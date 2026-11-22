import { Router } from "express";

import authRouter from "./auth.routes";

const apiRouter = Router();

apiRouter.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});

apiRouter.use("/auth", authRouter);

export default apiRouter;
