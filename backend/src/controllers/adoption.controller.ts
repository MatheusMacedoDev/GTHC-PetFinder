import type { Request, Response } from "express";

import type { HousingTypes } from "../../generated/prisma/client";
import {
    createAdoptionRequest,
    listAdoptionRequests,
    updateAdoptionRequestStatus,
    type AdoptionRequestDecision,
} from "../services/adoption.service";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type AdoptionRequestBody = {
    petId?: number;
    name?: string;
    email?: string;
    phone?: string;
    housingType?: string;
    peopleLivingWithYou?: number;
    timeOutOfHome?: number;
    petExperience?: string;
    motivation?: string;
    allInAgreement?: boolean;
};

type UpdateAdoptionRequestBody = {
    status?: string;
};

function isValidPhone(phone: string) {
    const digits = phone.replace(/\D/g, "");
    const localDigits =
        digits.startsWith("55") && digits.length > 11
            ? digits.slice(2)
            : digits;

    if (localDigits.length !== 11) {
        return false;
    }

    const areaCode = Number(localDigits.slice(0, 2));

    return areaCode >= 11 && areaCode <= 99 && localDigits[2] === "9";
}

export async function createAdoptionRequestHandler(
    req: Request,
    res: Response,
) {
    if (!req.user) {
        return res.status(401).json({ error: "Não autenticado." });
    }

    const body = (req.body ?? {}) as AdoptionRequestBody;
    const petId = typeof body.petId === "number" ? body.petId : Number.NaN;
    const name = typeof body.name === "string" ? body.name.trim() : "";

    const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    const phone = typeof body.phone === "string" ? body.phone.trim() : "";

    const housingType =
        typeof body.housingType === "string"
            ? body.housingType.toUpperCase()
            : "";

    const peopleLivingWithYou =
        typeof body.peopleLivingWithYou === "number"
            ? body.peopleLivingWithYou
            : Number.NaN;

    const timeOutOfHome =
        typeof body.timeOutOfHome === "number"
            ? body.timeOutOfHome
            : Number.NaN;

    const petExperience =
        typeof body.petExperience === "string" ? body.petExperience.trim() : "";

    const motivation =
        typeof body.motivation === "string" ? body.motivation.trim() : "";

    const allInAgreement = body.allInAgreement === true;

    if (!Number.isInteger(petId) || petId <= 0) {
        return res.status(400).json({ error: "Informe um pet válido." });
    }

    if (name === "") {
        return res.status(400).json({ error: "Informe seu nome completo." });
    }

    if (!emailPattern.test(email)) {
        return res.status(400).json({ error: "Informe um e-mail válido." });
    }

    if (phone === "") {
        return res.status(400).json({ error: "Informe seu telefone." });
    }

    if (!isValidPhone(phone)) {
        return res
            .status(400)
            .json({ error: "Informe um telefone celular válido com DDD." });
    }

    if (housingType !== "HOUSE" && housingType !== "APARTMENT") {
        return res.status(400).json({ error: "Informe o tipo de moradia." });
    }

    if (
        !Number.isInteger(peopleLivingWithYou) ||
        peopleLivingWithYou < 0 ||
        peopleLivingWithYou > 50
    ) {
        return res.status(400).json({
            error: "Informe quantas pessoas moram com você.",
        });
    }

    if (
        !Number.isInteger(timeOutOfHome) ||
        timeOutOfHome < 0 ||
        timeOutOfHome > 24
    ) {
        return res.status(400).json({ error: "Informe o tempo fora de casa." });
    }

    if (motivation === "") {
        return res.status(400).json({ error: "Informe sua motivação." });
    }

    if (!allInAgreement) {
        return res
            .status(400)
            .json({ error: "Confirme o acordo para enviar." });
    }

    try {
        const result = await createAdoptionRequest({
            userId: req.user.id,
            petId,
            name,
            email,
            phone,
            housingType: housingType as HousingTypes,
            peopleLivingWithYou,
            timeOutOfHome,
            petExperience,
            motivation,
            allInAgreement,
        });

        if (!result.ok) {
            if (result.reason === "pet_not_found") {
                return res.status(404).json({ error: "Pet não encontrado." });
            }

            if (result.reason === "pet_adopted") {
                return res
                    .status(400)
                    .json({ error: "Este pet já foi adotado." });
            }

            if (result.reason === "duplicate_request") {
                return res.status(400).json({
                    error: "Você já enviou uma solicitação para este pet.",
                });
            }

            return res.status(400).json({ error: "E-mail já cadastrado." });
        }

        return res.status(201).json({ request: result.request });
    } catch (error) {
        console.error(error);
        return res
            .status(500)
            .json({ error: "Erro ao enviar a solicitação de adoção." });
    }
}

export async function listAdoptionRequestsHandler(req: Request, res: Response) {
    const shelterId = req.user?.shelterId;

    if (!shelterId) {
        return res.status(403).json({ error: "Abrigo não identificado." });
    }

    try {
        const requests = await listAdoptionRequests(shelterId);

        return res.json(requests);
    } catch (error) {
        console.error(error);
        return res
            .status(500)
            .json({ error: "Erro ao buscar os pedidos de adoção." });
    }
}

export async function updateAdoptionRequestStatusHandler(
    req: Request,
    res: Response,
) {
    const shelterId = req.user?.shelterId;

    if (!shelterId) {
        return res.status(403).json({ error: "Abrigo não identificado." });
    }

    const id = Number(req.params.id);
    const body = (req.body ?? {}) as UpdateAdoptionRequestBody;

    const status =
        typeof body.status === "string" ? body.status.toUpperCase() : "";

    if (status !== "APPROVED" && status !== "REJECTED") {
        return res.status(400).json({ error: "Status inválido." });
    }

    const decision: AdoptionRequestDecision = status;

    try {
        const result = await updateAdoptionRequestStatus(
            id,
            shelterId,
            decision,
        );

        if (!result.ok) {
            if (result.reason === "not_found") {
                return res
                    .status(404)
                    .json({ error: "Solicitação de adoção não encontrada." });
            }

            if (result.reason === "pet_adopted") {
                return res
                    .status(400)
                    .json({ error: "Este pet já foi adotado." });
            }

            return res
                .status(400)
                .json({ error: "Esta solicitação já foi processada." });
        }

        return res.json({ request: result.request });
    } catch (error) {
        console.error(error);

        return res
            .status(500)
            .json({ error: "Erro ao atualizar a solicitação de adoção." });
    }
}
