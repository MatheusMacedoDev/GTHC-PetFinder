import { Router } from "express";

import {
    createAdoptionRequestHandler,
    listAdoptionRequestsHandler,
    updateAdoptionRequestStatusHandler,
} from "../controllers/adoption.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";

const adoptionRouter = Router();

adoptionRouter.get(
    "/",
    requireAuth,
    requireRole("SHELTER"),
    listAdoptionRequestsHandler,
);

adoptionRouter.patch(
    "/:id/status",
    requireAuth,
    requireRole("SHELTER"),
    updateAdoptionRequestStatusHandler,
);

adoptionRouter.post(
    "/",
    requireAuth,
    requireRole("ADOPTER"),
    createAdoptionRequestHandler,
);

export default adoptionRouter;
