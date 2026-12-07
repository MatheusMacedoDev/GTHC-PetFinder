import bcrypt from "bcrypt";
import { SignJWT } from "jose";

import { env } from "../config/env";
import { prisma } from "../infra/database/connection";
import {
    Prisma,
    type HousingTypes,
    type Role,
} from "../../generated/prisma/client";

export type AuthShelter = {
    id: number;
    name: string;
    isVerified: boolean;
};

export type AuthAdopter = {
    phoneNumber: string;
    housingType: HousingTypes;
    peopleLivingWithYou: number;
    timeOutOfHome: number;
    petExperience: string;
};

export type AuthUser = {
    id: number;
    name: string;
    email: string;
    role: Role;
    shelterId: number | null;
    shelter: AuthShelter | null;
    adopter: AuthAdopter | null;
};

export type RegisterInput = {
    name: string;
    email: string;
    password: string;
    role: Role;
    shelterName?: string;
};

export type LoginInput = {
    email: string;
    password: string;
};

export type AuthSession = {
    token: string;
    user: AuthUser;
};

const userSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    shelterId: true,
    adopter: {
        select: {
            phoneNumber: true,
            housingType: true,
            peopleLivingWithYou: true,
            timeOutOfHome: true,
            petExperience: true,
        },
    },
    shelter: {
        select: {
            id: true,
            name: true,
            isVerified: true,
        },
    },
} as const;

const jwtSecret = new TextEncoder().encode(env.JWT_SECRET);

export async function register(input: RegisterInput): Promise<AuthUser | null> {
    const email = input.email.trim().toLowerCase();
    const name = input.name.trim();
    const password = await bcrypt.hash(input.password, 10);

    try {
        if (input.role === "SHELTER") {
            return await prisma.$transaction(async (transaction) => {
                const shelter = await transaction.shelter.create({
                    data: {
                        name: input.shelterName?.trim() ?? "",
                    },
                });

                return transaction.user.create({
                    data: {
                        name,
                        email,
                        password,
                        role: "SHELTER",
                        shelterId: shelter.id,
                    },
                    select: userSelect,
                });
            });
        }

        return await prisma.user.create({
            data: {
                name,
                email,
                password,
                role: "ADOPTER",
            },
            select: userSelect,
        });
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            return null;
        }

        throw error;
    }
}

export async function login(input: LoginInput): Promise<AuthSession | null> {
    const email = input.email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
        where: { email },
        select: {
            ...userSelect,
            password: true,
        },
    });

    if (!user) {
        return null;
    }

    const passwordMatches = await bcrypt.compare(input.password, user.password);

    if (!passwordMatches) {
        return null;
    }

    const token = await new SignJWT({
        role: user.role,
        shelterId: user.shelterId,
    })
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(String(user.id))
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(jwtSecret);

    return {
        token,
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            shelterId: user.shelterId,
            shelter: user.shelter,
            adopter: user.adopter,
        },
    };
}
