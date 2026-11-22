import type {
    HousingType,
    PetSex,
    PetSize,
    PetSpecies,
    PetStatus,
    RequestStatus,
} from "../../../domain/entities";

export type AdopterSeed = {
    name: string;
    email: string;
    phoneNumber: string;
    housingType: HousingType;
    peopleLivingWithYou: number;
    timeOutOfHome: number;
    petExperience: string;
};

export type PetSeed = {
    name: string;
    species: PetSpecies;
    birthDate: string;
    animalSize: PetSize;
    sex: PetSex;
    status: PetStatus;
    breed: string;
    petCity: string;
    petState: string;
    description: string;
    photoFiles: string[];
    isVaccinated: boolean;
    isNeutered: boolean;
    isDewormed: boolean;
    isMicrochipped: boolean;
};

export type ShelterSeed = {
    name: string;
    isVerified: boolean;
    admin: {
        name: string;
        email: string;
    };
};

export type AdoptionRequestSeed = {
    adopterEmail: string;
    petName: string;
    status: RequestStatus;
    createdAt: Date;
    motivation: string;
    allInAgreement: boolean;
};
