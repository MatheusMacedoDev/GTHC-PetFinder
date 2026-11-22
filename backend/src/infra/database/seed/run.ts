import { prisma } from "../connection";
import seed from "./seed";

seed(prisma)
    .then(() => console.log("Seed completed."))
    .catch((error: Error) => {
        console.error("Seed failed:", error);
        process.exitCode = 1;
    })
    .finally(() => prisma.$disconnect());
