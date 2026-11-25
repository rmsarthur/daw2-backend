import "dotenv/config";
import { beforeAll, afterAll } from "vitest";
import prisma from "../../src/prisma.js";
import { prismaTest } from "./prisma-test.js";

beforeAll(async () => {
  if (process.env.VITEST !== "true") {
    throw new Error("Ambiente de testes não identificado.");
  }

  if (!process.env.DATABASE_URL_TEST) {
    throw new Error("DATABASE_URL_TEST não configurada.");
  }

  await prisma.$connect();
  await prismaTest.$connect();
});

afterAll(async () => {
  await prismaTest.$disconnect();
  await prisma.$disconnect();
});