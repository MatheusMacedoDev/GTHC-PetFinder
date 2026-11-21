import type { LucideIcon } from "lucide-react";

import type { DashboardSection } from "../../types";

export type Role = "ADOPTER" | "SHELTER";

export type DashboardNavItem = {
    id: DashboardSection;
    label: string;
    icon: LucideIcon;
};

export type DashboardShelter = {
    id: number;
    name: string;
    isVerified: boolean;
};

export type DashboardProfile = {
    name: string;
    role: Role;
};
