import type { LucideIcon } from "lucide-react";

import type { DashboardSection } from "../../types";

export type DashboardNavItem = {
    id: DashboardSection;
    label: string;
    icon: LucideIcon;
};
