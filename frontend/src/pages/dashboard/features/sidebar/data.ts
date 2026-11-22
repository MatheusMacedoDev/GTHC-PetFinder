import { ClipboardList, PawPrint } from "lucide-react";

import type { DashboardNavItem } from "./types";

export const navigationLinks: DashboardNavItem[] = [
    { id: "pets", label: "Meus pets", icon: PawPrint },
    { id: "requests", label: "Pedidos de adoção", icon: ClipboardList },
];
