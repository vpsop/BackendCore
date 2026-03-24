import { ENV } from "@/config/Env";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

declare global {
    // Prevent multiple instances in development (hot reload)
    // eslint-disable-next-line no-var
    var prisma: PrismaClient | undefined;
}

const createClient = () => {
    const isProd = ENV.NODE_ENV === "production";
    const pgAdapter = new PrismaPg({ connectionString: ENV.DATABASE_URL });
    return new PrismaClient({
        adapter: pgAdapter
    });
}

export const prisma = global.prisma ?? createClient();

if (ENV.NODE_ENV !== "production") {
    global.prisma = prisma;
}