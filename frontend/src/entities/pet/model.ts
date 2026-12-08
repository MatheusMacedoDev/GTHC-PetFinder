export type PetSpecies = "DOG" | "CAT" | "OTHER";
export type PetSize = "SMALL" | "MEDIUM" | "LARGE";
export type PetStatus = "AVAILABLE" | "IN_PROGRESS" | "ADOPTED";
export type PetSex = "MALE" | "FEMALE";

export interface Pet {
    id: number;
    name: string;
    age: string;
    breed: string;
    size: string;
    sex: "Fêmea" | "Macho";
    location: string;
    image: string;
    gallery: string[];
    description: string;
    health: string[];
    shelter: string;
    shelterVerified: boolean;
    status: PetStatus;
}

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

export type PetInput = Omit<
    PetDetail,
    "id" | "shelterId" | "shelter" | "status"
>;
