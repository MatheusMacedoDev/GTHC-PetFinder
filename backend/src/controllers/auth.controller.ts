import type { Request, Response } from "express";

import { login, register } from "../services/auth.service";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type RegisterBody = {
    name?: string;
    email?: string;
    password?: string;
    role?: string;
    shelterName?: string;
};

type LoginBody = {
    email?: string;
    password?: string;
};

export async function registerUserHandler(req: Request, res: Response) {
    const body = (req.body ?? {}) as RegisterBody;

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const role = body.role;
    const shelterName =
        typeof body.shelterName === "string" ? body.shelterName.trim() : "";

    if (role !== "ADOPTER" && role !== "SHELTER") {
        return res.status(400).json({ error: "Perfil inválido." });
    }

    if (name === "") {
        return res.status(400).json({
            error:
                role === "SHELTER"
                    ? "Informe o nome do responsável."
                    : "Informe seu nome completo.",
        });
    }

    if (!emailPattern.test(email)) {
        return res.status(400).json({ error: "Informe um e-mail válido." });
    }

    if (password === "") {
        return res.status(400).json({ error: "Informe uma senha." });
    }

    if (role === "SHELTER" && shelterName === "") {
        return res.status(400).json({ error: "Informe o nome do abrigo." });
    }

    try {
        const user = await register({
            name,
            email,
            password,
            role,
            shelterName,
        });

        if (!user) {
            return res.status(409).json({ error: "E-mail já cadastrado." });
        }

        return res.status(201).json({ user });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao criar a conta." });
    }
}

export async function loginUserHandler(req: Request, res: Response) {
    const body = (req.body ?? {}) as LoginBody;
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!emailPattern.test(email)) {
        return res.status(400).json({ error: "Informe um e-mail válido." });
    }

    if (password === "") {
        return res.status(400).json({ error: "Informe sua senha." });
    }

    try {
        const session = await login({ email, password });

        if (!session) {
            return res
                .status(401)
                .json({ error: "E-mail ou senha incorretos." });
        }

        return res.json(session);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao entrar na conta." });
    }
}
