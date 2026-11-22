import type { LucideIcon } from "lucide-react";

import type { UserRole } from "../../entities/user/model";

export type RegisterFormValues = {
    role: UserRole;
    name: string;
    shelterName: string;
    email: string;
    password: string;
    confirmPassword: string;
};

export type RoleOption = {
    role: UserRole;
    title: string;
    description: string;
    icon: LucideIcon;
};
