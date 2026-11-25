
import "dotenv/config";
import express from "express";
import jwt from "jsonwebtoken";
import request from "supertest";
import { describe, it, expect } from "vitest";

import {
  autenticar,
  autorizar,
} from "../src/middlewares/auth.middleware.js";

const JWT_SECRET = process.env.JWT_SECRET ?? "";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET não configurado.");
}

type TipoUsuario = "ADMIN" | "INSTITUICAO" | "ADOTANTE";

function gerarToken(
  tipo: TipoUsuario,
  vinculo: {
    id_instituicao: number | null;
    id_adotante: number | null;
  }
) {
  return jwt.sign(
    {
      id_usuario: 1,
      tipo,
      ...vinculo,
    },
    JWT_SECRET,
    { algorithm: "HS256" }
  );
}

function criarApp() {
  const app = express();

  app.get("/protegido", autenticar, (req, res) => {
    return res.status(200).json({
      usuario: req.usuario,
    });
  });

  app.get(
    "/admin",
    autenticar,
    autorizar("ADMIN"),
    (_req, res) => res.status(200).json({ mensagem: "Acesso permitido" })
  );

  app.get(
    "/instituicao",
    autenticar,
    autorizar("INSTITUICAO"),
    (_req, res) => res.status(200).json({ mensagem: "Acesso permitido" })
  );

  app.get(
    "/adotante",
    autenticar,
    autorizar("ADOTANTE"),
    (_req, res) => res.status(200).json({ mensagem: "Acesso permitido" })
  );

  return app;
}

describe("Middleware de autenticação e autorização", () => {
  const app = criarApp();

  describe("Autenticação", () => {
    it("deve rejeitar requisição sem token", async () => {
      const resposta = await request(app).get("/protegido");

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe("Token não informado.");
    });

    it("deve rejeitar token inválido", async () => {
      const resposta = await request(app)
        .get("/protegido")
        .set("Authorization", "Bearer token-invalido");

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe("Token inválido ou expirado.");
    });

    it("deve aceitar token válido de administrador", async () => {
      const token = gerarToken("ADMIN", {
        id_instituicao: null,
        id_adotante: null,
      });

      const resposta = await request(app)
        .get("/protegido")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.usuario.tipo).toBe("ADMIN");
    });

    it("deve aceitar token válido de instituição", async () => {
      const token = gerarToken("INSTITUICAO", {
        id_instituicao: null,
        id_adotante: null,
      });

      const resposta = await request(app)
        .get("/protegido")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.usuario.tipo).toBe("INSTITUICAO");
    });

    it("deve aceitar token válido de adotante", async () => {
      const token = gerarToken("ADOTANTE", {
        id_instituicao: null,
        id_adotante: null,
      });

      const resposta = await request(app)
        .get("/protegido")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.usuario.tipo).toBe("ADOTANTE");
    });

    it("deve rejeitar token com conteúdo inválido", async () => {
      const token = jwt.sign(
        {
          id_usuario: -1,
          tipo: "ADMIN",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET,
        { algorithm: "HS256" }
      );

      const resposta = await request(app)
        .get("/protegido")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe("Conteúdo do token inválido.");
    });
  });

  describe("Autorização", () => {
    it("deve permitir acesso ao perfil autorizado", async () => {
      const token = gerarToken("ADMIN", {
        id_instituicao: null,
        id_adotante: null,
      });

      const resposta = await request(app)
        .get("/admin")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
    });

    it("deve bloquear perfil sem permissão", async () => {
      const token = gerarToken("ADOTANTE", {
        id_instituicao: null,
        id_adotante: null,
      });

      const resposta = await request(app)
        .get("/admin")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Você não possui permissão para acessar este recurso."
      );
    });

    it("deve permitir acesso à instituição", async () => {
      const token = gerarToken("INSTITUICAO", {
        id_instituicao: 1,
        id_adotante: null,
      });

      const resposta = await request(app)
        .get("/instituicao")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
    });

    it("deve permitir acesso ao adotante", async () => {
      const token = gerarToken("ADOTANTE", {
        id_instituicao: null,
        id_adotante: 1,
      });

      const resposta = await request(app)
        .get("/adotante")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
    });
  });
});
