import type { LoginFormValues } from "./types";

export function getLoginValidationErrors(values: LoginFormValues) {
    const errors: string[] = [];
    const email = values.email.trim();

    if (email === "") {
        errors.push("Informe seu e-mail.");
    }

    if (values.password === "") {
        errors.push("Informe sua senha.");
    }

    return errors;
}
