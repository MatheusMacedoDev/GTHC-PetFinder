import { getSession } from "../entities/user/session";

const API_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:3000/api";

type ApiErrorResponse = {
    error?: string;
};

export async function apiRequest<T>(
    path: string,
    options: RequestInit = {},
): Promise<T> {
    const headers = new Headers(options.headers);
    const token = getSession()?.token;

    headers.set("Content-Type", "application/json");

    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers,
    }).catch(() => {
        throw new Error("Não foi possível conectar ao servidor.");
    });

    const data = (await response.json().catch(() => null)) as
        | T
        | ApiErrorResponse
        | null;

    if (!response.ok) {
        const errorData = data as ApiErrorResponse | null;
        throw new Error(errorData?.error ?? "Erro inesperado.");
    }

    return data as T;
}
