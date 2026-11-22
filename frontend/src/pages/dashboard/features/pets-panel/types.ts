export type PetSpecies = "DOG" | "CAT" | "OTHER";

export type PetSize = "SMALL" | "MEDIUM" | "LARGE";

export type PetStatus = "AVAILABLE" | "IN_PROGRESS" | "ADOPTED";

export type PetSex = "MALE" | "FEMALE";

export type DashboardPet = {
    id: number;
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
};

export type DashboardPetInput = Omit<DashboardPet, "id">;
