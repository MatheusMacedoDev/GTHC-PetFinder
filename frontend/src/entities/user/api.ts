import { apiRequest } from "../../shared/api";
import type {
    AuthSession,
    AuthUser,
    LoginInput,
    RegisterInput,
} from "./model";

export function registerUser(
    input: RegisterInput,
): Promise<{ user: AuthUser }> {
    return apiRequest<{ user: AuthUser }>("/auth/register", {
        method: "POST",
        body: JSON.stringify(input),
    });
}

export function loginUser(input: LoginInput): Promise<AuthSession> {
    return apiRequest<AuthSession>("/auth/login", {
        method: "POST",
        body: JSON.stringify(input),
    });
}
