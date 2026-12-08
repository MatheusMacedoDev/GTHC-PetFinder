import type {
    PetSex,
    PetSize,
    PetSpecies,
    PetStatus,
    Prisma,
} from "../../generated/prisma/client";
import { prisma } from "../infra/database/connection";

export type PetListItem = {
    id: number;
    name: string;
    species: PetSpecies;
    breed: string;
    birthDate: string;
    animalSize: PetSize;
    petCity: string;
    petState: string;
    status: PetStatus;
    photoUrl: string | null;
};

export type PetDetail = {
    id: number;
    shelterId: number;
    name: string;
    species: PetSpecies;
    birthDate: string;
    animalSize: PetSize;
    description: string;
    photoUrls: string[];
    status: PetStatus;
    sex: PetSex;
    breed: string;
    petCity: string;
    petState: string;
    isVaccinated: boolean;
    isNeutered: boolean;
    isDewormed: boolean;
    isMicrochipped: boolean;
    shelter: {
        id: number;
        name: string;
        isVerified: boolean;
    };
};

export type PetInput = {
    name: string;
    species: PetSpecies;
    birthDate: Date;
    animalSize: PetSize;
    description: string;
    photoUrls: string[];
    sex: PetSex;
    breed: string;
    petCity: string;
    petState: string;
    isVaccinated: boolean;
    isNeutered: boolean;
    isDewormed: boolean;
    isMicrochipped: boolean;
};

type PetFilters = {
    species?: PetSpecies;
    animalSize?: PetSize;
    ageMax?: number;
    shelterId?: number;
};

const petListSelect = {
    id: true,
    name: true,
    species: true,
    breed: true,
    birthDate: true,
    animalSize: true,
    petCity: true,
    petState: true,
    status: true,
    photoUrls: true,
} as const;

const petDetailSelect = {
    id: true,
    shelterId: true,
    name: true,
    species: true,
    birthDate: true,
    animalSize: true,
    description: true,
    photoUrls: true,
    status: true,
    sex: true,
    breed: true,
    petCity: true,
    petState: true,
    isVaccinated: true,
    isNeutered: true,
    isDewormed: true,
    isMicrochipped: true,
    shelter: {
        select: {
            id: true,
            name: true,
            isVerified: true,
        },
    },
} as const;

type PetListRow = Prisma.PetGetPayload<{ select: typeof petListSelect }>;
type PetDetailRow = Prisma.PetGetPayload<{ select: typeof petDetailSelect }>;

function toDateOnly(date: Date) {
    return date.toISOString().slice(0, 10);
}

function toPetListItem(pet: PetListRow): PetListItem {
    return {
        id: pet.id,
        name: pet.name,
        species: pet.species,
        breed: pet.breed,
        birthDate: toDateOnly(pet.birthDate),
        animalSize: pet.animalSize,
        petCity: pet.petCity,
        petState: pet.petState,
        status: pet.status,
        photoUrl: pet.photoUrls[0] ?? null,
    };
}

function toPetDetail(pet: PetDetailRow): PetDetail {
    return {
        ...pet,
        birthDate: toDateOnly(pet.birthDate),
    };
}

function yearsAgo(years: number) {
    const today = new Date();
    return new Date(
        Date.UTC(
            today.getUTCFullYear() - years,
            today.getUTCMonth(),
            today.getUTCDate(),
        ),
    );
}

export async function listPets(filters: PetFilters): Promise<PetListItem[]> {
    const where: Prisma.PetWhereInput = {
        deletedAt: null,
    };

    if (filters.species) {
        where.species = filters.species;
    }

    if (filters.animalSize) {
        where.animalSize = filters.animalSize;
    }

    if (filters.shelterId !== undefined) {
        where.shelterId = filters.shelterId;
    }

    if (filters.ageMax !== undefined) {
        where.birthDate = { gte: yearsAgo(filters.ageMax) };
    }

    const pets = await prisma.pet.findMany({
        where,
        select: petListSelect,
        orderBy: { id: "asc" },
    });

    return pets.map(toPetListItem);
}

export async function getPet(id: number): Promise<PetDetail | null> {
    const pet = await prisma.pet.findFirst({
        where: {
            id,
            deletedAt: null,
        },
        select: petDetailSelect,
    });

    return pet ? toPetDetail(pet) : null;
}

export async function createPet(
    shelterId: number,
    input: PetInput,
): Promise<PetDetail> {
    const pet = await prisma.pet.create({
        data: {
            ...input,
            shelterId,
        },
        select: petDetailSelect,
    });

    return toPetDetail(pet);
}

export async function updatePet(
    id: number,
    shelterId: number,
    input: PetInput,
): Promise<PetDetail | null> {
    const existingPet = await prisma.pet.findFirst({
        where: {
            id,
            shelterId,
            deletedAt: null,
        },
        select: { id: true },
    });

    if (!existingPet) {
        return null;
    }

    const pet = await prisma.pet.update({
        where: { id: existingPet.id },
        data: input,
        select: petDetailSelect,
    });

    return toPetDetail(pet);
}

export async function deletePet(
    id: number,
    shelterId: number,
): Promise<boolean> {
    return prisma.$transaction(async (transaction) => {
        const pet = await transaction.pet.findFirst({
            where: {
                id,
                shelterId,
                deletedAt: null,
            },
            select: {
                id: true,
            },
        });

        if (!pet) {
            return false;
        }

        await transaction.pet.update({
            where: { id: pet.id },
            data: {
                deletedAt: new Date(),
            },
        });

        await transaction.adoptionRequest.updateMany({
            where: {
                petId: pet.id,
                status: "PENDING",
            },
            data: {
                status: "REJECTED",
            },
        });

        return true;
    });
}
