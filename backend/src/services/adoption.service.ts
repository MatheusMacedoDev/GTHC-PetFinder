import {
    RequestStatus,
    type HousingTypes,
} from "../../generated/prisma/client";
import { prisma } from "../infra/database/connection";

export type CreateAdoptionRequestInput = {
    userId: number;
    petId: number;
    name: string;
    email: string;
    phone: string;
    housingType: HousingTypes;
    peopleLivingWithYou: number;
    timeOutOfHome: number;
    petExperience: string;
    motivation: string;
    allInAgreement: boolean;
};

export type AdoptionRequestSummary = {
    id: number;
    petId: number;
    status: RequestStatus;
    createdAt: Date;
};

export type ShelterAdoptionRequest = {
    id: number;
    petName: string;
    adopterName: string;
    createdAt: Date;
    motivation: string;
    status: RequestStatus;
    housingType: HousingTypes;
    petExperience: string;
};

export type CreateAdoptionRequestResult =
    | { ok: true; request: AdoptionRequestSummary }
    | {
          ok: false;
          reason:
              | "pet_not_found"
              | "pet_adopted"
              | "duplicate_request"
              | "email_taken";
      };

export type AdoptionRequestDecision = "APPROVED" | "REJECTED";

export type UpdateAdoptionRequestStatusResult =
    | { ok: true; request: AdoptionRequestSummary }
    | {
          ok: false;
          reason: "not_found" | "already_processed" | "pet_adopted";
      };

const activeRequestStatuses = [RequestStatus.PENDING, RequestStatus.APPROVED];

export async function createAdoptionRequest(
    input: CreateAdoptionRequestInput,
): Promise<CreateAdoptionRequestResult> {
    try {
        return await prisma.$transaction(
            async (transaction): Promise<CreateAdoptionRequestResult> => {
                const pet = await transaction.pet.findFirst({
                    where: {
                        id: input.petId,
                        deletedAt: null,
                    },
                    select: {
                        id: true,
                        status: true,
                    },
                });

                if (!pet) {
                    return { ok: false, reason: "pet_not_found" };
                }

                if (pet.status === "ADOPTED") {
                    return { ok: false, reason: "pet_adopted" };
                }

                const existingRequest =
                    await transaction.adoptionRequest.findFirst({
                        where: {
                            petId: pet.id,
                            status: { in: activeRequestStatuses },
                            adopter: {
                                is: {
                                    userId: input.userId,
                                },
                            },
                        },
                        select: { id: true },
                    });

                if (existingRequest) {
                    return { ok: false, reason: "duplicate_request" };
                }

                const adopterProfile = await transaction.adopter.upsert({
                    where: { userId: input.userId },
                    create: {
                        userId: input.userId,
                        phoneNumber: input.phone,
                        housingType: input.housingType,
                        peopleLivingWithYou: input.peopleLivingWithYou,
                        timeOutOfHome: input.timeOutOfHome,
                        petExperience: input.petExperience,
                    },
                    update: {
                        phoneNumber: input.phone,
                        housingType: input.housingType,
                        peopleLivingWithYou: input.peopleLivingWithYou,
                        timeOutOfHome: input.timeOutOfHome,
                        petExperience: input.petExperience,
                    },
                    select: { id: true },
                });

                await transaction.user.update({
                    where: { id: input.userId },
                    data: {
                        name: input.name,
                        email: input.email,
                    },
                });

                const request = await transaction.adoptionRequest.create({
                    data: {
                        adopterId: adopterProfile.id,
                        petId: pet.id,
                        motivation: input.motivation,
                        allInAgreement: input.allInAgreement,
                    },
                    select: {
                        id: true,
                        petId: true,
                        status: true,
                        createdAt: true,
                    },
                });

                if (pet.status === "AVAILABLE") {
                    await transaction.pet.update({
                        where: { id: pet.id },
                        data: { status: "IN_PROGRESS" },
                    });
                }

                return { ok: true, request };
            },
        );
    } catch (error) {
        throw error;
    }
}

export async function listAdoptionRequests(
    shelterId: number,
): Promise<ShelterAdoptionRequest[]> {
    const requests = await prisma.adoptionRequest.findMany({
        where: {
            pet: {
                shelterId,
                deletedAt: null,
            },
        },
        select: {
            id: true,
            createdAt: true,
            motivation: true,
            status: true,
            pet: {
                select: {
                    name: true,
                },
            },
            adopter: {
                select: {
                    housingType: true,
                    petExperience: true,
                    user: {
                        select: {
                            name: true,
                        },
                    },
                },
            },
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    return requests.map((request) => ({
        id: request.id,
        petName: request.pet.name,
        adopterName: request.adopter.user.name,
        createdAt: request.createdAt,
        motivation: request.motivation,
        status: request.status,
        housingType: request.adopter.housingType,
        petExperience: request.adopter.petExperience,
    }));
}

export async function updateAdoptionRequestStatus(
    id: number,
    shelterId: number,
    status: AdoptionRequestDecision,
): Promise<UpdateAdoptionRequestStatusResult> {
    return prisma.$transaction(async (transaction) => {
        const request = await transaction.adoptionRequest.findFirst({
            where: {
                id,
                pet: {
                    shelterId,
                    deletedAt: null,
                },
            },
            select: {
                id: true,
                petId: true,
                status: true,
                pet: {
                    select: {
                        status: true,
                    },
                },
            },
        });

        if (!request) {
            return { ok: false, reason: "not_found" };
        }

        if (request.status !== "PENDING") {
            return { ok: false, reason: "already_processed" };
        }

        if (request.pet.status === "ADOPTED") {
            return { ok: false, reason: "pet_adopted" };
        }

        const updatedRequest = await transaction.adoptionRequest.update({
            where: { id: request.id },
            data: { status },
            select: {
                id: true,
                petId: true,
                status: true,
                createdAt: true,
            },
        });

        if (status === "APPROVED") {
            await transaction.pet.update({
                where: { id: request.petId },
                data: { status: "ADOPTED" },
            });

            await transaction.adoptionRequest.updateMany({
                where: {
                    petId: request.petId,
                    id: { not: request.id },
                    status: "PENDING",
                },
                data: { status: "REJECTED" },
            });
        } else {
            const remainingPending = await transaction.adoptionRequest.count({
                where: {
                    petId: request.petId,
                    status: "PENDING",
                },
            });

            if (remainingPending === 0) {
                await transaction.pet.updateMany({
                    where: {
                        id: request.petId,
                        status: "IN_PROGRESS",
                    },
                    data: { status: "AVAILABLE" },
                });
            }
        }

        return { ok: true, request: updatedRequest };
    });
}
