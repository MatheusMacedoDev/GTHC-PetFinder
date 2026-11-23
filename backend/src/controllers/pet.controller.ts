import type { Request, Response } from "express";

import type {
    PetSex,
    PetSize,
    PetSpecies,
    PetStatus,
} from "../../generated/prisma/client";
import {
    createPet,
    deletePet,
    getPet,
    listPets,
    updatePet,
    type PetInput,
} from "../services/pet.service";

type PetBody = {
    name?: string;
    species?: string;
    birthDate?: string;
    animalSize?: string;
    description?: string;
    photoUrls?: string[];
    status?: string;
    sex?: string;
    breed?: string;
    petCity?: string;
    petState?: string;
    isVaccinated?: boolean;
    isNeutered?: boolean;
    isDewormed?: boolean;
    isMicrochipped?: boolean;
};

function parsePetBody(value: Request["body"]): PetInput {
    const body = (value ?? {}) as PetBody;

    return {
        name: body.name ?? "",
        species: (body.species ?? "DOG").toUpperCase() as PetSpecies,
        birthDate: new Date(`${body.birthDate ?? ""}T00:00:00.000Z`),
        animalSize: (body.animalSize ?? "MEDIUM").toUpperCase() as PetSize,
        description: body.description ?? "",
        photoUrls: Array.isArray(body.photoUrls) ? body.photoUrls : [],
        status: (body.status ?? "AVAILABLE").toUpperCase() as PetStatus,
        sex: (body.sex ?? "FEMALE").toUpperCase() as PetSex,
        breed: body.breed ?? "",
        petCity: body.petCity ?? "",
        petState: (body.petState ?? "").toUpperCase(),
        isVaccinated: body.isVaccinated === true,
        isNeutered: body.isNeutered === true,
        isDewormed: body.isDewormed === true,
        isMicrochipped: body.isMicrochipped === true,
    };
}

export async function listPetsHandler(req: Request, res: Response) {
    const species =
        typeof req.query.species === "string"
            ? (req.query.species.toUpperCase() as PetSpecies)
            : undefined;

    const size =
        typeof req.query.size === "string"
            ? (req.query.size.toUpperCase() as PetSize)
            : undefined;

    const ageMax =
        typeof req.query.ageMax === "string"
            ? Number(req.query.ageMax)
            : undefined;

    const shelterId =
        typeof req.query.shelterId === "string"
            ? Number(req.query.shelterId)
            : undefined;

    try {
        const pets = await listPets({
            species,
            animalSize: size,
            ageMax,
            shelterId,
        });

        return res.json(pets);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao buscar os pets." });
    }
}

export async function getPetHandler(req: Request, res: Response) {
    const id = Number(req.params.id);

    try {
        const pet = await getPet(id);

        if (!pet) {
            return res.status(404).json({ error: "Pet não encontrado." });
        }

        return res.json(pet);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao buscar o pet." });
    }
}

export async function createPetHandler(req: Request, res: Response) {
    if (!req.user?.shelterId) {
        return res.status(403).json({ error: "Abrigo não identificado." });
    }

    try {
        const pet = await createPet(req.user.shelterId, parsePetBody(req.body));

        return res.status(201).json(pet);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao cadastrar o pet." });
    }
}

export async function updatePetHandler(req: Request, res: Response) {
    if (!req.user?.shelterId) {
        return res.status(403).json({ error: "Abrigo não identificado." });
    }

    try {
        const pet = await updatePet(
            Number(req.params.id),
            req.user.shelterId,
            parsePetBody(req.body),
        );

        if (!pet) {
            return res.status(404).json({ error: "Pet não encontrado." });
        }

        return res.json(pet);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao atualizar o pet." });
    }
}

export async function deletePetHandler(req: Request, res: Response) {
    if (!req.user?.shelterId) {
        return res.status(403).json({ error: "Abrigo não identificado." });
    }

    try {
        const deleted = await deletePet(
            Number(req.params.id),
            req.user.shelterId,
        );

        if (!deleted) {
            return res.status(404).json({ error: "Pet não encontrado." });
        }

        return res.json({ message: "Pet excluído." });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao excluir o pet." });
    }
}
