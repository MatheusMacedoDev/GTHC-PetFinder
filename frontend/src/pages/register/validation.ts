import type { RegisterFormValues } from "./types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getRegisterValidationErrors(values: RegisterFormValues) {
    const errors: string[] = [];
    const name = values.name.trim();
    const shelterName = values.shelterName.trim();
    const email = values.email.trim();

    if (name === "") {
        errors.push(
            values.role === "SHELTER"
                ? "Informe o nome do responsável."
                : "Informe seu nome completo.",
        );
    }

    if (values.role === "SHELTER" && shelterName === "") {
        errors.push("Informe o nome do abrigo.");
    }

    if (email === "") {
        errors.push("Informe seu e-mail.");
    } else if (!emailPattern.test(email)) {
        errors.push("Informe um e-mail válido.");
    }

    if (values.password.length < 8) {
        errors.push("Crie uma senha com pelo menos 8 caracteres.");
    }

    if (values.confirmPassword === "") {
        errors.push("Confirme sua senha.");
    } else if (values.confirmPassword !== values.password) {
        errors.push("As senhas não coincidem.");
    }

    return errors;
}
