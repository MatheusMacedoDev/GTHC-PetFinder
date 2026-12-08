import { apiRequest } from "../../shared/api";

import type {
    AdoptionRequestDecision,
    AdoptionRequestSummary,
    CreateAdoptionRequestInput,
    ShelterAdoptionRequest,
} from "./model";

export function createAdoptionRequest(
    input: CreateAdoptionRequestInput,
): Promise<{ request: AdoptionRequestSummary }> {
    return apiRequest<{ request: AdoptionRequestSummary }>("/adoptions", {
        method: "POST",
        body: JSON.stringify(input),
    });
}

export function listAdoptionRequests(): Promise<ShelterAdoptionRequest[]> {
    return apiRequest<ShelterAdoptionRequest[]>("/adoptions");
}

export function updateAdoptionRequestStatus(
    id: number,
    status: AdoptionRequestDecision,
): Promise<{ request: AdoptionRequestSummary }> {
    return apiRequest<{ request: AdoptionRequestSummary }>(
        `/adoptions/${id}/status`,
        {
            method: "PATCH",
            body: JSON.stringify({ status }),
        },
    );
}
