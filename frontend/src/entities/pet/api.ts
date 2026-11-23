import { apiRequest } from "../../shared/api";

import type {
    PetDetail,
    PetInput,
    PetListItem,
    PetSize,
    PetSpecies,
} from "./model";

export type ListPetsParams = {
    species?: PetSpecies;
    size?: PetSize;
    ageMax?: number;
    shelterId?: number;
};

export function listPets(params: ListPetsParams = {}): Promise<PetListItem[]> {
    const query = new URLSearchParams();

    if (params.species) query.set("species", params.species);
    if (params.size) query.set("size", params.size);
    if (params.ageMax !== undefined) query.set("ageMax", String(params.ageMax));
    if (params.shelterId !== undefined) {
        query.set("shelterId", String(params.shelterId));
    }

    const suffix = query.toString() ? `?${query.toString()}` : "";

    return apiRequest<PetListItem[]>(`/pets${suffix}`);
}

export function getPet(id: number): Promise<PetDetail> {
    return apiRequest<PetDetail>(`/pets/${id}`);
}

export function createPet(input: PetInput): Promise<PetDetail> {
    return apiRequest<PetDetail>("/pets", {
        method: "POST",
        body: JSON.stringify(input),
    });
}

export function updatePet(id: number, input: PetInput): Promise<PetDetail> {
    return apiRequest<PetDetail>(`/pets/${id}`, {
        method: "PUT",
        body: JSON.stringify(input),
    });
}

export function deletePet(id: number): Promise<{ message: string }> {
    return apiRequest<{ message: string }>(`/pets/${id}`, {
        method: "DELETE",
    });
}
