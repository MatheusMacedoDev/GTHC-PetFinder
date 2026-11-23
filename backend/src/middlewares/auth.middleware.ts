import type { NextFunction, Request, Response } from "express";
import { jwtVerify } from "jose";

import type { Role } from "../../generated/prisma/client";
import { env } from "../config/env";

const jwtSecret = new TextEncoder().encode(env.JWT_SECRET);

type AuthTokenPayload = {
    sub?: string;
    role?: string;
    shelterId?: number | null;
};

export async function requireAuth(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Não autenticado." });
    }

    const token = authorization.slice("Bearer ".length);

    try {
        const { payload } = await jwtVerify(token, jwtSecret);
        const data = payload as AuthTokenPayload;
        const id = Number(data.sub);

        if (
            !Number.isInteger(id) ||
            (data.role !== "ADOPTER" && data.role !== "SHELTER")
        ) {
            return res.status(401).json({ error: "Sessão inválida." });
        }

        req.user = {
            id,
            role: data.role,
            shelterId:
                typeof data.shelterId === "number" ? data.shelterId : null,
        };

        next();
    } catch {
        return res.status(401).json({ error: "Sessão inválida." });
    }
}

export function requireRole(role: Role) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: "Não autenticado." });
        }

        if (req.user.role !== role) {
            return res.status(403).json({ error: "Acesso negado." });
        }

        next();
    };
}
