import { Router } from "express";

import { createAdoptionRequestHandler } from "../controllers/adoption.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";

const adoptionRouter = Router();

adoptionRouter.post(
    "/",
    requireAuth,
    requireRole("ADOPTER"),
    createAdoptionRequestHandler,
);

export default adoptionRouter;
