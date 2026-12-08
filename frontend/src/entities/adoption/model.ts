export type HousingType = "HOUSE" | "APARTMENT";

export type AdoptionRequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export type AdoptionRequestDecision = Extract<
    AdoptionRequestStatus,
    "APPROVED" | "REJECTED"
>;

export type CreateAdoptionRequestInput = {
    petId: number;
    name: string;
    email: string;
    phone: string;
    housingType: HousingType;
    peopleLivingWithYou: number;
    timeOutOfHome: number;
    petExperience: string;
    motivation: string;
    allInAgreement: boolean;
};

export type AdoptionRequestSummary = {
    id: number;
    petId: number;
    status: AdoptionRequestStatus;
    createdAt: string;
};

export type ShelterAdoptionRequest = {
    id: number;
    petName: string;
    adopterName: string;
    createdAt: string;
    motivation: string;
    status: AdoptionRequestStatus;
    housingType: HousingType;
    petExperience: string;
};
