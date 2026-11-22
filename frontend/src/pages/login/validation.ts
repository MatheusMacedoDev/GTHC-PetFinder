import type { LoginFormValues } from "./types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getLoginValidationErrors(values: LoginFormValues) {
    const errors: string[] = [];
    const email = values.email.trim();

    if (email === "") {
        errors.push("Informe seu e-mail.");
    } else if (!emailPattern.test(email)) {
        errors.push("Informe um e-mail válido.");
    }

    if (values.password === "") {
        errors.push("Informe sua senha.");
    }

    return errors;
}
