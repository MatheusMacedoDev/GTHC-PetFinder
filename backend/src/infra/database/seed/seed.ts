import bcrypt from "bcrypt";

import type { PrismaClient } from "../../../../generated/prisma/client";
import {
    adopterSeeds,
    adoptionRequestSeeds,
    petSeeds,
    shelterSeed,
} from "./data";

const DEFAULT_PASSWORD = "pet12345";
const PUBLIC_API_URL = process.env.PUBLIC_API_URL ?? "http://localhost:3000";

export default async function seed(prisma: PrismaClient) {
    if (process.env.NODE_ENV === "production") {
        throw new Error("Refusing to seed a production database.");
    }

    const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 10);

    await prisma.$transaction(async (transaction) => {
        await transaction.adoptionRequest.deleteMany();
        await transaction.pet.deleteMany();
        await transaction.adopter.deleteMany();
        await transaction.user.deleteMany();
        await transaction.shelter.deleteMany();

        const shelter = await transaction.shelter.create({
            data: {
                name: shelterSeed.name,
                isVerified: shelterSeed.isVerified,
            },
        });

        await transaction.user.create({
            data: {
                name: shelterSeed.admin.name,
                email: shelterSeed.admin.email,
                password: passwordHash,
                role: "SHELTER",
                shelterId: shelter.id,
            },
        });

        const adopterIds = new Map<string, number>();

        for (const adopter of adopterSeeds) {
            const user = await transaction.user.create({
                data: {
                    name: adopter.name,
                    email: adopter.email,
                    password: passwordHash,
                    role: "ADOPTER",
                },
            });

            const profile = await transaction.adopter.create({
                data: {
                    userId: user.id,
                    peopleLivingWithYou: adopter.peopleLivingWithYou,
                    timeOutOfHome: adopter.timeOutOfHome,
                    petExperience: adopter.petExperience,
                    phoneNumber: adopter.phoneNumber,
                    housingType: adopter.housingType,
                },
            });

            adopterIds.set(adopter.email, profile.id);
        }

        const createdPets = await transaction.pet.createManyAndReturn({
            data: petSeeds.map(({ photoFiles, birthDate, ...pet }) => ({
                ...pet,
                birthDate: new Date(`${birthDate}T00:00:00.000Z`),
                photoUrls: photoFiles.map(
                    (file) => `${PUBLIC_API_URL}/uploads/pets/${file}`,
                ),
                shelterId: shelter.id,
            })),
            select: { id: true, name: true },
        });

        const petIds = new Map(createdPets.map((pet) => [pet.name, pet.id]));

        await transaction.adoptionRequest.createMany({
            data: adoptionRequestSeeds.map((request) => {
                const adopterId = adopterIds.get(request.adopterEmail);
                const petId = petIds.get(request.petName);

                if (!adopterId) {
                    throw new Error(
                        `Adopter not found: ${request.adopterEmail}`,
                    );
                }

                if (!petId) {
                    throw new Error(`Pet not found: ${request.petName}`);
                }

                return {
                    adopterId,
                    petId,
                    status: request.status,
                    createdAt: request.createdAt,
                    motivation: request.motivation,
                    allInAgreement: request.allInAgreement,
                };
            }),
        });
    });
}
