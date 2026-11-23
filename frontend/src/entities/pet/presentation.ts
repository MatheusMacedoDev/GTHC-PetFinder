import type { PetSize, PetStatus } from "./model";

export const petSizeLabels: Record<PetSize, string> = {
    SMALL: "Pequeno",
    MEDIUM: "Médio",
    LARGE: "Grande",
};

export const petStatusMeta: Record<PetStatus, { label: string; tone: string }> = {
    AVAILABLE: { label: "Disponível", tone: "available" },
    IN_PROGRESS: { label: "Em processo", tone: "process" },
    ADOPTED: { label: "Adotado", tone: "adopted" },
};
