import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client.js";

const databaseUrl = process.env.DATABASE_URL_TEST;

if (!databaseUrl) {
  throw new Error("DATABASE_URL_TEST não configurada.");
}

const adapter = new PrismaPg({
  connectionString: databaseUrl,
});

export const prismaTest = new PrismaClient({ adapter });