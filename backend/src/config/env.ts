import "dotenv/config";

const port = Number(process.env.PORT ?? 3000);
const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
    console.error("DATABASE_URL is not set.");
    process.exit(1);
}

if (!Number.isInteger(port) || port <= 0) {
    console.error("PORT must be a positive integer.");
    process.exit(1);
}

export const env = {
    PORT: port,
    FRONTEND_URL: frontendUrl,
    DATABASE_URL: databaseUrl,
};
