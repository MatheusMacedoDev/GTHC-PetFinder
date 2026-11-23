import { Router } from "express";

import authRouter from "./auth.routes";
import petRouter from "./pet.routes";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

apiRouter.use("/auth", authRouter);
apiRouter.use("/pets", petRouter);

export default apiRouter;
