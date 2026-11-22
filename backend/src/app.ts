import cors from "cors";
import express from "express";

import { env } from "./config/env";
import { notFoundMiddleware } from "./middlewares/not-found.middleware";

import apiRouter from "./routes";

const app = express();

app.use(
    cors({
        origin: env.FRONTEND_URL,
    }),
);

app.use(express.json());
app.use("/uploads", express.static("public/uploads"));
app.use("/api", apiRouter);
app.use(notFoundMiddleware);

app.listen(env.PORT, () => {
    console.log(`API listening on port ${env.PORT}`);
});
