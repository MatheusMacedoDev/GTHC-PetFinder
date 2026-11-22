import type {
    HousingTypes,
    PetSex,
    PetSize,
    PetSpecies,
    PetStatus,
    RequestStatus,
} from "../../../../generated/prisma/client";

export type AdopterSeed = {
    name: string;
    email: string;
    phoneNumber: string;
    housingType: HousingTypes;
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
