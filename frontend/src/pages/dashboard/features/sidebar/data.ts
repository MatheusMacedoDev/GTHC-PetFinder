import { ClipboardList, PawPrint } from "lucide-react";

import type {
    DashboardNavItem,
    DashboardProfile,
    DashboardShelter,
} from "./types";

export const navigationLinks: DashboardNavItem[] = [
    { id: "pets", label: "Meus pets", icon: PawPrint },
    { id: "requests", label: "Pedidos de adoção", icon: ClipboardList },
];

export const shelter: DashboardShelter = {
    id: 1,
    name: "Patas Felizes",
    isVerified: true,
};

export const profile: DashboardProfile = {
    name: "Camila Rocha",
    role: "SHELTER",
};
