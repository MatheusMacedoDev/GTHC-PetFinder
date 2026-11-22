import "dotenv/config";

const port = Number(process.env.PORT ?? 3000);
const frontendUrl = process.env.FRONTEND_URL ?? "http://localhost:5173";
const databaseUrl = process.env.DATABASE_URL;
const jwtSecret = process.env.JWT_SECRET;

if (!databaseUrl) {
    console.error("DATABASE_URL is not set.");
    process.exit(1);
}

if (!jwtSecret) {
    console.error("JWT_SECRET is not set.");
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
    JWT_SECRET: jwtSecret,
};
