import type { DashboardRequest } from "./types";

function minutesAgo(minutes: number) {
    return new Date(Date.now() - minutes * 60_000).toISOString();
}

export const requests: DashboardRequest[] = [
    {
        id: 1,
        adopterName: "Marina Alves",
        petId: 1,
        petName: "Nina",
        createdAt: minutesAgo(12),
        motivation:
            "Tenho experiência com cães e quero dar um lar tranquilo para a Nina.",
        status: "PENDING",
        allInAgreement: true,
        housingType: "HOUSE",
        petExperience: "experiência com cães",
    },
    {
        id: 2,
        adopterName: "Rafael Costa",
        petId: 2,
        petName: "Bento",
        createdAt: minutesAgo(60),
        motivation:
            "Moro em um apartamento telado e já tenho um gato; posso oferecer um ambiente seguro.",
        status: "PENDING",
        allInAgreement: true,
        housingType: "APARTMENT",
        petExperience: "ambiente telado, 1 gato",
    },
    {
        id: 3,
        adopterName: "Joana Silva",
        petId: 3,
        petName: "Lola",
        createdAt: minutesAgo(24 * 60),
        motivation:
            "Tenho quintal em casa e busco um companheiro para as crianças.",
        status: "PENDING",
        allInAgreement: true,
        housingType: "HOUSE",
        petExperience: "quintal, crianças",
    },
];
