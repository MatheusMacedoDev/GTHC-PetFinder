import express, { type Express, type Request, type Response } from "express";

const app: Express = express();
const port = 3000;

app.use("/uploads", express.static("public/uploads"));

app.listen(port, () => {
    console.log(`App listening on port ${port}`);
});
