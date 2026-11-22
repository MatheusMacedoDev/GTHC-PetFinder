export type UserRole = "ADOPTER" | "SHELTER";

export type AuthShelter = {
    id: number;
    name: string;
    isVerified: boolean;
};

export type AuthUser = {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    shelterId: number | null;
    shelter: AuthShelter | null;
};

export type AuthSession = {
    token: string;
    user: AuthUser;
};

export type RegisterInput = {
    name: string;
    email: string;
    password: string;
    role: UserRole;
    shelterName?: string;
};

export type LoginInput = {
    email: string;
    password: string;
};

export function getLandingPath(role: UserRole) {
    return role === "SHELTER" ? "/dashboard" : "/";
}
