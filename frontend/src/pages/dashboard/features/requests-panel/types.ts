export type RequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export type HousingType = "HOUSE" | "APARTMENT";

export type DashboardRequest = {
    id: number;
    adopterName: string;
    petId: number;
    petName: string;
    createdAt: string;
    motivation: string;
    status: RequestStatus;
    allInAgreement: boolean;
    housingType: HousingType;
    petExperience: string;
};
