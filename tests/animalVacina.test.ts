
import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { prismaTest } from "./helpers/prisma-test.js";

describe("AnimalVacina", () => {
  const sufixo = Date.now().toString();
  const senha = "Senha123456";

  let tokenAdmin: string;
  let tokenInstituicaoA: string;
  let tokenInstituicaoB: string;
  let tokenAdotante: string;

  let idAnimalA: number;
  let idAnimalB: number;
  let idVacina: number;
  let idVacinaB: number;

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

  async function registrarAplicacao(
    token: string,
    dados: {
      id_animal: number;
      id_vacina: number;
      data_aplicacao?: string;
    }
  ) {
    return request(app)
      .post("/animal-vacinas")
      .set("Authorization", `Bearer ${token}`)
      .send({
        data_aplicacao: "2026-01-15",
        ...dados,
      });
  }

  beforeAll(async () => {
    const senhaHash = await bcrypt.hash(senha, 10);

                              
    const instituicaoA = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCNPJValido(),
        razao_social: `Instituição A ${sufixo}`,
        endereco: "Rua A, 123",
      },
    });

    const instituicaoB = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCNPJValido(),
        razao_social: `Instituição B ${sufixo}`,
        endereco: "Rua B, 456",
      },
    });

                          
    await prismaTest.usuario.create({
      data: {
        nome: "Administrador AnimalVacina",
        email: `admin-av-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

                                      
    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Instituição A",
        email: `instituicao-a-av-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: instituicaoA.id_instituicao,
      },
    });

    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Instituição B",
        email: `instituicao-b-av-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: instituicaoB.id_instituicao,
      },
    });

                                        
    const animalA = await prismaTest.animal.create({
      data: {
        tipo: "Cachorro",
        raca: "Labrador",
        id_instituicao: instituicaoA.id_instituicao,
      },
    });

    const animalB = await prismaTest.animal.create({
      data: {
        tipo: "Gato",
        raca: "Siamês",
        id_instituicao: instituicaoB.id_instituicao,
      },
    });

    idAnimalA = animalA.id_animal;
    idAnimalB = animalB.id_animal;

                    
    const vacina = await prismaTest.vacina.create({
      data: {
        nome: `Vacina Animal A ${sufixo}`,
      },
    });

    const vacina2 = await prismaTest.vacina.create({
      data: {
        nome: `Vacina Animal B ${sufixo}`,
      },
    });

    idVacina = vacina.id_vacina;
    idVacinaB = vacina2.id_vacina;

                                           
    const cadastroAdotante = await request(app)
      .post("/auth/registrar-adotante")
      .send({
        nome: "Adotante AnimalVacina",
        email: `adotante-av-${sufixo}@teste.com`,
        senha,
        cpf: gerarCPFValido(),
        endereco: "Rua do Adotante, 789",
        tipo_residencia: "CASA",
        possui_animais: false,
        quantidade_animais: 0,
      });

    expect(cadastroAdotante.status).toBe(201);

                                  
    const logins = await Promise.all([
      request(app).post("/auth/login").send({
        email: `admin-av-${sufixo}@teste.com`,
        senha,
      }),
      request(app).post("/auth/login").send({
        email: `instituicao-a-av-${sufixo}@teste.com`,
        senha,
      }),
      request(app).post("/auth/login").send({
        email: `instituicao-b-av-${sufixo}@teste.com`,
        senha,
      }),
      request(app).post("/auth/login").send({
        email: `adotante-av-${sufixo}@teste.com`,
        senha,
      }),
    ]);

    expect(logins.every((login) => login.status === 200)).toBe(true);

    tokenAdmin = logins[0].body.token;
    tokenInstituicaoA = logins[1].body.token;
    tokenInstituicaoB = logins[2].body.token;
    tokenAdotante = logins[3].body.token;
  });

  describe("Autenticação", () => {
    it("não deve permitir listar aplicações sem autenticação", async () => {
      const resposta = await request(app).get("/animal-vacinas");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir buscar aplicação sem autenticação", async () => {
      const resposta = await request(app).get("/animal-vacinas/1");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir registrar aplicação sem autenticação", async () => {
      const resposta = await request(app)
        .post("/animal-vacinas")
        .send({
          id_animal: idAnimalA,
          id_vacina: idVacina,
          data_aplicacao: "2026-01-15",
        });

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir atualizar aplicação sem autenticação", async () => {
      const resposta = await request(app)
        .put("/animal-vacinas/1")
        .send({ data_aplicacao: "2026-02-15" });

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir excluir aplicação sem autenticação", async () => {
      const resposta = await request(app).delete("/animal-vacinas/1");

      expect(resposta.status).toBe(401);
    });
  });

  describe("Cadastro", () => {
    it("deve permitir que um administrador registre uma aplicação", async () => {
      const resposta = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      expect(resposta.status).toBe(201);
      expect(resposta.body.id_animal).toBe(idAnimalA);
      expect(resposta.body.id_vacina).toBe(idVacina);
    });

    it("deve permitir que uma instituição registre uma aplicação para seu animal", async () => {
      const resposta = await registrarAplicacao(tokenInstituicaoA, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      expect(resposta.status).toBe(201);
      expect(resposta.body.id_animal).toBe(idAnimalA);
    });

    it("não deve permitir que uma instituição registre aplicação para animal de outra instituição", async () => {
      const resposta = await registrarAplicacao(tokenInstituicaoA, {
        id_animal: idAnimalB,
        id_vacina: idVacina,
      });

      expect(resposta.status).toBe(400);
    });

    it("não deve permitir que um adotante registre uma aplicação", async () => {
      const resposta = await registrarAplicacao(tokenAdotante, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      expect(resposta.status).toBe(403);
    });

    it("não deve registrar aplicação sem ID do animal", async () => {
      const resposta = await request(app)
        .post("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_vacina: idVacina,
          data_aplicacao: "2026-01-15",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve registrar aplicação sem ID da vacina", async () => {
      const resposta = await request(app)
        .post("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_animal: idAnimalA,
          data_aplicacao: "2026-01-15",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve registrar aplicação sem data", async () => {
      const resposta = await request(app)
        .post("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_animal: idAnimalA,
          id_vacina: idVacina,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve registrar aplicação com ID de animal inexistente", async () => {
      const resposta = await registrarAplicacao(tokenAdmin, {
        id_animal: 999999999,
        id_vacina: idVacina,
      });

      expect(resposta.status).toBe(400);
    });

    it("não deve registrar aplicação com ID de vacina inexistente", async () => {
      const resposta = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: 999999999,
      });

      expect(resposta.status).toBe(400);
    });

    it("não deve registrar aplicação com IDs negativos", async () => {
      const resposta = await registrarAplicacao(tokenAdmin, {
        id_animal: -1,
        id_vacina: idVacina,
      });

      expect(resposta.status).toBe(400);
    });

    it("não deve registrar aplicação com data inválida", async () => {
      const resposta = await request(app)
        .post("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_animal: idAnimalA,
          id_vacina: idVacina,
          data_aplicacao: "data-invalida",
        });

      expect(resposta.status).toBe(400);
    });
  });

  describe("Listagem", () => {
    it("deve permitir que um administrador liste as aplicações", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);
    });

    it("deve permitir que uma instituição liste suas aplicações", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenInstituicaoA}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);

      expect(
        resposta.body.every(
          (registro: { animal: { id_instituicao: number } }) =>
            registro.animal.id_instituicao ===
            Number(
              resposta.body[0]?.animal.id_instituicao ??
                registro.animal.id_instituicao
            )
        )
      ).toBe(true);
    });

    it("não deve retornar aplicações de outra instituição", async () => {
      const aplicacaoB = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalB,
        id_vacina: idVacinaB,
      });

      expect(aplicacaoB.status).toBe(201);

      const resposta = await request(app)
        .get("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenInstituicaoA}`);

      expect(resposta.status).toBe(200);

      expect(
        resposta.body.some(
          (registro: { id_animal_vacina: number }) =>
            registro.id_animal_vacina ===
            aplicacaoB.body.id_animal_vacina
        )
      ).toBe(false);
    });

    it("deve permitir que um adotante liste as aplicações", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);
    });

    it("deve retornar as aplicações em ordem decrescente de data", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);

      const datas = resposta.body.map(
        (registro: { data_aplicacao: string }) =>
          new Date(registro.data_aplicacao).getTime()
      );

      expect(datas).toEqual([...datas].sort((a: number, b: number) => b - a));
    });
  });

  describe("Busca por ID", () => {
    it("deve buscar uma aplicação pelo ID", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const id = cadastro.body.id_animal_vacina;

      const resposta = await request(app)
        .get(`/animal-vacinas/${id}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_animal_vacina).toBe(id);
    });

    it("deve permitir que uma instituição busque aplicação de seu animal", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .get(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`);

      expect(resposta.status).toBe(200);
    });

    it("não deve permitir que uma instituição busque aplicação de animal de outra instituição", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalB,
        id_vacina: idVacinaB,
      });

      const resposta = await request(app)
        .get(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`);

      expect(resposta.status).toBe(404);
    });

    it("não deve buscar aplicação com ID inválido", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve buscar aplicação com ID negativo", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas/-1")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve buscar aplicação inexistente", async () => {
      const resposta = await request(app)
        .get("/animal-vacinas/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(404);
    });
  });

  describe("Atualização", () => {
    it("deve permitir que um administrador atualize uma aplicação", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ data_aplicacao: "2026-03-20" });

      expect(resposta.status).toBe(200);
      expect(new Date(resposta.body.data_aplicacao).toISOString()).toContain(
        "2026-03-20"
      );
    });

    it("deve permitir que uma instituição atualize aplicação de seu animal", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`)
        .send({ id_vacina: idVacinaB });

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_vacina).toBe(idVacinaB);
    });

    it("não deve permitir que uma instituição atualize aplicação de outra instituição", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalB,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`)
        .send({ data_aplicacao: "2026-04-20" });

      expect(resposta.status).toBe(400);
    });

    it("não deve permitir que um adotante atualize uma aplicação", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({ data_aplicacao: "2026-05-20" });

      expect(resposta.status).toBe(403);
    });

    it("não deve atualizar aplicação com ID de animal inexistente", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ id_animal: 999999999 });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar aplicação com ID de vacina inexistente", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ id_vacina: 999999999 });

      expect(resposta.status).toBe(400);
    });

    it("não deve transferir aplicação para animal de outra instituição", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`)
        .send({ id_animal: idAnimalB });

      expect(resposta.status).toBe(400);
    });

    it("deve permitir atualização parcial sem alterar os dados", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({});

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_animal).toBe(idAnimalA);
      expect(resposta.body.id_vacina).toBe(idVacina);
    });

    it("não deve atualizar aplicação com data inválida", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .put(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ data_aplicacao: "data-invalida" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar aplicação com ID inválido", async () => {
      const resposta = await request(app)
        .put("/animal-vacinas/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ data_aplicacao: "2026-06-20" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar aplicação inexistente", async () => {
      const resposta = await request(app)
        .put("/animal-vacinas/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ data_aplicacao: "2026-06-20" });

      expect(resposta.status).toBe(400);
    });
  });

  describe("Exclusão", () => {
    it("deve permitir que um administrador exclua uma aplicação", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const id = cadastro.body.id_animal_vacina;

      const resposta = await request(app)
        .delete(`/animal-vacinas/${id}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(204);

      const registro = await prismaTest.animalVacina.findUnique({
        where: { id_animal_vacina: id },
      });

      expect(registro).toBeNull();
    });

    it("deve permitir que uma instituição exclua aplicação de seu animal", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .delete(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`);

      expect(resposta.status).toBe(204);
    });

    it("não deve permitir que uma instituição exclua aplicação de outra instituição", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalB,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .delete(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenInstituicaoA}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve permitir que um adotante exclua uma aplicação", async () => {
      const cadastro = await registrarAplicacao(tokenAdmin, {
        id_animal: idAnimalA,
        id_vacina: idVacina,
      });

      const resposta = await request(app)
        .delete(`/animal-vacinas/${cadastro.body.id_animal_vacina}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(403);
    });

    it("não deve excluir aplicação com ID inválido", async () => {
      const resposta = await request(app)
        .delete("/animal-vacinas/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve excluir aplicação inexistente", async () => {
      const resposta = await request(app)
        .delete("/animal-vacinas/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });
  });
});
