import { apiRequest } from "../../shared/api";

import type {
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
