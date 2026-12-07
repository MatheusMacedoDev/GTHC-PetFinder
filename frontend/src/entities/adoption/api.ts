import { apiRequest } from "../../shared/api";

import type {
    AdoptionRequestSummary,
    CreateAdoptionRequestInput,
} from "./model";

export function createAdoptionRequest(
    input: CreateAdoptionRequestInput,
): Promise<{ request: AdoptionRequestSummary }> {
    return apiRequest<{ request: AdoptionRequestSummary }>("/adoptions", {
        method: "POST",
        body: JSON.stringify(input),
    });
}
