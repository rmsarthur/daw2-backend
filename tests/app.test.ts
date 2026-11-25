
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("API Match de Adoção", () => {
  it("deve responder na rota principal", async () => {
    const resposta = await request(app).get("/");

    expect(resposta.status).toBe(200);
    expect(resposta.body).toEqual({
      mensagem: "API Match de Adoção funcionando!",
    });
  });
});
