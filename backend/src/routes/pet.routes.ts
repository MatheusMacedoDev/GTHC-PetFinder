import { Router } from "express";

import {
    createPetHandler,
    deletePetHandler,
    getPetHandler,
    listPetsHandler,
    updatePetHandler,
} from "../controllers/pet.controller";
import { requireAuth, requireRole } from "../middlewares/auth.middleware";

const petRouter = Router();

petRouter.get("/", listPetsHandler);
petRouter.get("/:id", getPetHandler);
petRouter.post("/", requireAuth, requireRole("SHELTER"), createPetHandler);
petRouter.put("/:id", requireAuth, requireRole("SHELTER"), updatePetHandler);
petRouter.delete(
    "/:id",
    requireAuth,
    requireRole("SHELTER"),
    deletePetHandler,
);

export default petRouter;
