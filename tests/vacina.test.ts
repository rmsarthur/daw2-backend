
import { randomInt } from "node:crypto";
import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import bcrypt from "bcryptjs";

import app from "../src/app.js";
import { prismaTest } from "./helpers/prisma-test.js";

describe("Módulo de Vacinas", () => {
  const sufixo = Date.now().toString();

  let tokenAdmin: string;
  let tokenInstituicao: string;
  let tokenAdotante: string;

  let idInstituicao: number;
  let idVacinaBase: number;

  const nomeVacinaBase = `Vacina Teste ${sufixo}`;

  function calcularDigito(base: string, pesos: number[]): number {
    const soma = base
      .split("")
      .reduce((total, digito, indice) => {
        return total + Number(digito) * pesos[indice];
      }, 0);

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  }

  function gerarCPFValido(): string {
    const base = Array.from(
      { length: 9 },
      () => randomInt(0, 10).toString()
    ).join("");

    const primeiroDigito = calcularDigito(
      base,
      [10, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    const segundoDigito = calcularDigito(
      `${base}${primeiroDigito}`,
      [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    return `${base}${primeiroDigito}${segundoDigito}`;
  }

  function gerarCNPJValido(): string {
    const base = Array.from(
      { length: 12 },
      () => randomInt(0, 10).toString()
    ).join("");

    const primeiroDigito = calcularDigito(
      base,
      [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    const segundoDigito = calcularDigito(
      `${base}${primeiroDigito}`,
      [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

    return `${base}${primeiroDigito}${segundoDigito}`;
  }

  beforeAll(async () => {
                                 
    const instituicao = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCNPJValido(),
        razao_social: `Instituição Teste ${sufixo}`,
        endereco: "Rua de Teste, 123",
      },
    });

    idInstituicao = instituicao.id_instituicao;

    const senhaHash = await bcrypt.hash("Senha123456", 10);

                          
    await prismaTest.usuario.create({
      data: {
        nome: "Administrador de Teste",
        email: `admin-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

                                   
    await prismaTest.usuario.create({
      data: {
        nome: "Usuário da Instituição",
        email: `instituicao-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: idInstituicao,
      },
    });

                                                                
    const cadastroAdotante = await request(app)
      .post("/auth/registrar-adotante")
      .send({
        nome: "Adotante de Teste",
        email: `adotante-${sufixo}@teste.com`,
        senha: "Senha123456",
        cpf: gerarCPFValido(),
        endereco: "Rua do Adotante, 123",
        tipo_residencia: "CASA",
        possui_animais: false,
        quantidade_animais: 0,
      });

    expect(cadastroAdotante.status).toBe(201);

                                   
    const loginAdmin = await request(app)
      .post("/auth/login")
      .send({
        email: `admin-${sufixo}@teste.com`,
        senha: "Senha123456",
      });

    expect(loginAdmin.status).toBe(200);
    tokenAdmin = loginAdmin.body.token;

                                 
    const loginInstituicao = await request(app)
      .post("/auth/login")
      .send({
        email: `instituicao-${sufixo}@teste.com`,
        senha: "Senha123456",
      });

    expect(loginInstituicao.status).toBe(200);
    tokenInstituicao = loginInstituicao.body.token;

                              
    const loginAdotante = await request(app)
      .post("/auth/login")
      .send({
        email: `adotante-${sufixo}@teste.com`,
        senha: "Senha123456",
      });

    expect(loginAdotante.status).toBe(200);
    tokenAdotante = loginAdotante.body.token;

                                                   
    const vacina = await prismaTest.vacina.create({
      data: {
        nome: nomeVacinaBase,
      },
    });

    idVacinaBase = vacina.id_vacina;
  });

  describe("Autenticação", () => {
    it("não deve listar vacinas sem autenticação", async () => {
      const resposta = await request(app).get("/vacinas");

      expect(resposta.status).toBe(401);
    });

    it("não deve buscar vacina sem autenticação", async () => {
      const resposta = await request(app).get(
        `/vacinas/${idVacinaBase}`
      );

      expect(resposta.status).toBe(401);
    });

    it("não deve cadastrar vacina sem autenticação", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .send({ nome: "Vacina sem autenticação" });

      expect(resposta.status).toBe(401);
    });

    it("não deve atualizar vacina sem autenticação", async () => {
      const resposta = await request(app)
        .put(`/vacinas/${idVacinaBase}`)
        .send({ nome: "Vacina Atualizada" });

      expect(resposta.status).toBe(401);
    });

    it("não deve excluir vacina sem autenticação", async () => {
      const resposta = await request(app).delete(
        `/vacinas/${idVacinaBase}`
      );

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir acesso com token inválido", async () => {
      const resposta = await request(app)
        .get("/vacinas")
        .set("Authorization", "Bearer token-invalido");

      expect(resposta.status).toBe(401);
    });
  });

  describe("Cadastro", () => {
    it("deve permitir que um administrador cadastre uma vacina", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: `Vacina Admin ${sufixo}`,
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.nome).toBe(`Vacina Admin ${sufixo}`);
      expect(resposta.body.id_vacina).toBeDefined();
    });

    it("deve permitir que uma instituição cadastre uma vacina", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({
          nome: `Vacina Instituição ${sufixo}`,
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.nome).toBe(
        `Vacina Instituição ${sufixo}`
      );
    });

    it("não deve permitir que um adotante cadastre uma vacina", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({
          nome: "Vacina Não Autorizada",
        });

      expect(resposta.status).toBe(403);
    });

    it("não deve cadastrar vacina com nome vazio", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: "",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar vacina sem nome", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({});

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar vacina com nome maior que 150 caracteres", async () => {
      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: "A".repeat(151),
        });

      expect(resposta.status).toBe(400);
    });

    it("deve aceitar nome com exatamente 150 caracteres", async () => {
      const nome = "A".repeat(150);

      const resposta = await request(app)
        .post("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ nome });

      expect(resposta.status).toBe(201);
      expect(resposta.body.nome).toBe(nome);
    });
  });

  describe("Listagem", () => {
    it("deve listar vacinas como administrador", async () => {
      const resposta = await request(app)
        .get("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);
      expect(
        resposta.body.some(
          (vacina: { id_vacina: number }) =>
            vacina.id_vacina === idVacinaBase
        )
      ).toBe(true);
    });

    it("deve listar vacinas como instituição", async () => {
      const resposta = await request(app)
        .get("/vacinas")
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);
    });

    it("deve listar vacinas como adotante", async () => {
      const resposta = await request(app)
        .get("/vacinas")
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);
    });

    it("deve ordenar as vacinas pelo nome", async () => {
      const resposta = await request(app)
        .get("/vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);

      const nomes = resposta.body.map(
        (vacina: { nome: string }) => vacina.nome
      );

      expect(nomes).toEqual(
        [...nomes].sort((a: string, b: string) =>
          a.localeCompare(b)
        )
      );
    });
  });

  describe("Busca por ID", () => {
    it("deve buscar uma vacina existente", async () => {
      const resposta = await request(app)
        .get(`/vacinas/${idVacinaBase}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_vacina).toBe(idVacinaBase);
      expect(resposta.body.nome).toBe(nomeVacinaBase);
    });

    it("deve permitir que um adotante busque uma vacina", async () => {
      const resposta = await request(app)
        .get(`/vacinas/${idVacinaBase}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_vacina).toBe(idVacinaBase);
    });

    it("deve retornar erro para ID inválido", async () => {
      const resposta = await request(app)
        .get("/vacinas/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("deve retornar erro para ID zero", async () => {
      const resposta = await request(app)
        .get("/vacinas/0")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("deve retornar erro para vacina inexistente", async () => {
      const resposta = await request(app)
        .get("/vacinas/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(404);
    });
  });

  describe("Atualização", () => {
    it("deve permitir que um administrador atualize uma vacina", async () => {
      const vacina = await prismaTest.vacina.create({
        data: {
          nome: `Vacina Para Atualizar Admin ${sufixo}`,
        },
      });

      const resposta = await request(app)
        .put(`/vacinas/${vacina.id_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: `Vacina Atualizada Admin ${sufixo}`,
        });

      expect(resposta.status).toBe(200);
      expect(resposta.body.nome).toBe(
        `Vacina Atualizada Admin ${sufixo}`
      );
    });

    it("deve permitir que uma instituição atualize uma vacina", async () => {
      const vacina = await prismaTest.vacina.create({
        data: {
          nome: `Vacina Para Atualizar Instituição ${sufixo}`,
        },
      });

      const resposta = await request(app)
        .put(`/vacinas/${vacina.id_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({
          nome: `Vacina Atualizada Instituição ${sufixo}`,
        });

      expect(resposta.status).toBe(200);
      expect(resposta.body.nome).toBe(
        `Vacina Atualizada Instituição ${sufixo}`
      );
    });

    it("não deve permitir que um adotante atualize uma vacina", async () => {
      const resposta = await request(app)
        .put(`/vacinas/${idVacinaBase}`)
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({
          nome: "Vacina Alterada por Adotante",
        });

      expect(resposta.status).toBe(403);
    });

    it("deve permitir atualização parcial", async () => {
      const vacina = await prismaTest.vacina.create({
        data: {
          nome: `Vacina Atualização Parcial ${sufixo}`,
        },
      });

      const resposta = await request(app)
        .put(`/vacinas/${vacina.id_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({});

      expect(resposta.status).toBe(200);
      expect(resposta.body.nome).toBe(vacina.nome);
    });

    it("não deve atualizar vacina com nome vazio", async () => {
      const resposta = await request(app)
        .put(`/vacinas/${idVacinaBase}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: "",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar vacina com nome maior que 150 caracteres", async () => {
      const resposta = await request(app)
        .put(`/vacinas/${idVacinaBase}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: "A".repeat(151),
        });

      expect(resposta.status).toBe(400);
    });

    it("deve retornar erro ao atualizar vacina inexistente", async () => {
      const resposta = await request(app)
        .put("/vacinas/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: "Vacina Inexistente",
        });

      expect(resposta.status).toBe(404);
    });

    it("deve retornar erro ao atualizar com ID inválido", async () => {
      const resposta = await request(app)
        .put("/vacinas/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          nome: "Vacina com ID Inválido",
        });

      expect(resposta.status).toBe(400);
    });
  });

  describe("Exclusão", () => {
    it("deve permitir que um administrador exclua uma vacina", async () => {
      const vacina = await prismaTest.vacina.create({
        data: {
          nome: `Vacina Para Excluir Admin ${sufixo}`,
        },
      });

      const resposta = await request(app)
        .delete(`/vacinas/${vacina.id_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(204);

      const vacinaExcluida = await prismaTest.vacina.findUnique({
        where: {
          id_vacina: vacina.id_vacina,
        },
      });

      expect(vacinaExcluida).toBeNull();
    });

    it("deve permitir que uma instituição exclua uma vacina", async () => {
      const vacina = await prismaTest.vacina.create({
        data: {
          nome: `Vacina Para Excluir Instituição ${sufixo}`,
        },
      });

      const resposta = await request(app)
        .delete(`/vacinas/${vacina.id_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(204);
    });

    it("não deve permitir que um adotante exclua uma vacina", async () => {
      const resposta = await request(app)
        .delete(`/vacinas/${idVacinaBase}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(403);
    });

    it("deve retornar erro ao excluir vacina inexistente", async () => {
      const resposta = await request(app)
        .delete("/vacinas/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("deve retornar erro ao excluir com ID inválido", async () => {
      const resposta = await request(app)
        .delete("/vacinas/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve excluir vacina vinculada a um animal", async () => {
      const vacina = await prismaTest.vacina.create({
        data: {
          nome: `Vacina Vinculada ${sufixo}`,
        },
      });

      const animal = await prismaTest.animal.create({
        data: {
          tipo: "Cachorro",
          raca: "Vira-lata",
          id_instituicao: idInstituicao,
        },
      });

      await prismaTest.animalVacina.create({
        data: {
          id_animal: animal.id_animal,
          id_vacina: vacina.id_vacina,
          data_aplicacao: new Date(),
        },
      });

      const resposta = await request(app)
        .delete(`/vacinas/${vacina.id_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);

      const vacinaExistente = await prismaTest.vacina.findUnique({
        where: {
          id_vacina: vacina.id_vacina,
        },
      });

      expect(vacinaExistente).not.toBeNull();
    });
  });
});
