
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomInt } from "node:crypto";
import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { prismaTest } from "./helpers/prisma-test.js";

describe("Matches", () => {
  const sufixo = `${Date.now()}-${randomInt(1000, 9999)}`;
  const senha = "Senha123456";
  const JWT_SECRET = process.env.JWT_SECRET;

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET não configurada.");
  }

  let idAnimalJaAprovado: number;
  let tokenAdmin: string;
  let tokenInstituicao: string;
  let tokenOutraInstituicao: string;
  let tokenAdotante: string;

  let idInstituicao: number;
  let idOutraInstituicao: number;

  let idAdotante: number;
  let idOutroAdotante: number;

  let idAnimal: number;
  let idOutroAnimal: number;
  let idAnimalOutraInstituicao: number;
  let idAnimalAprovacao: number;

  let idMatch: number;
  let idMatchOutraInstituicao: number;
  let idMatchAprovacao1: number;
  let idMatchAprovacao2: number;

  const cpfsUtilizados = new Set<string>();
  const cnpjsUtilizados = new Set<string>();

  function calcularDigito(numero: string, pesos: number[]): number {
    const soma = numero
      .split("")
      .reduce(
        (total, digito, indice) =>
          total + Number(digito) * pesos[indice],
        0
      );

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  }

  function gerarCpf(): string {
    let cpf: string;

    do {
      const base = String(randomInt(100000000, 999999999));

      const primeiroDigito = calcularDigito(base, [
        10, 9, 8, 7, 6, 5, 4, 3, 2,
      ]);

      const segundoDigito = calcularDigito(
        base + primeiroDigito,
        [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]
      );

      cpf = base + primeiroDigito + segundoDigito;
    } while (
      /^(\d)\1+$/.test(cpf) ||
      cpfsUtilizados.has(cpf)
    );

    cpfsUtilizados.add(cpf);

    return cpf;
  }

  function gerarCnpj(): string {
    let cnpj: string;

    do {
      const base = String(randomInt(100000000000, 999999999999));

      const primeiroDigito = calcularDigito(base, [
        5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
      ]);

      const segundoDigito = calcularDigito(
        base + primeiroDigito,
        [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
      );

      cnpj = base + primeiroDigito + segundoDigito;
    } while (
      /^(\d)\1+$/.test(cnpj) ||
      cnpjsUtilizados.has(cnpj)
    );

    cnpjsUtilizados.add(cnpj);

    return cnpj;
  }

  async function fazerLogin(email: string) {
    const resposta = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    expect(resposta.status).toBe(200);

    return resposta.body.token as string;
  }

  async function criarMatch(
    id_adotante: number,
    id_animal: number
  ) {
    return request(app)
      .post("/matches")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({ id_adotante, id_animal });
  }

  beforeAll(async () => {
    const senhaHash = await bcrypt.hash(senha, 10);

    await prismaTest.usuario.create({
      data: {
        nome: "Administrador Match",
        email: `admin-match-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

    const instituicao = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCnpj(),
        razao_social: `Instituição Match ${sufixo}`,
        endereco: "Rua da Instituição, 123",
      },
    });

    idInstituicao = instituicao.id_instituicao;

    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Instituição Match",
        email: `instituicao-match-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: idInstituicao,
      },
    });

    const outraInstituicao = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCnpj(),
        razao_social: `Outra Instituição Match ${sufixo}`,
        endereco: "Rua da Outra Instituição, 456",
      },
    });

    idOutraInstituicao = outraInstituicao.id_instituicao;

    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Outra Instituição",
        email: `outra-instituicao-match-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: idOutraInstituicao,
      },
    });

    const usuarioAdotante = await prismaTest.usuario.create({
      data: {
        nome: "Adotante Match",
        email: `adotante-match-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "ADOTANTE",
      },
    });

    const adotante = await prismaTest.adotante.create({
      data: {
        cpf: gerarCpf(),
        nome: "Adotante Match",
        endereco: "Rua do Adotante, 123",
        tipo_residencia: "CASA",
        possui_animais: false,
        quantidade_animais: 0,
        id_usuario: usuarioAdotante.id_usuario,
      },
    });

    idAdotante = adotante.id_adotante;

    const outroAdotante = await prismaTest.adotante.create({
      data: {
        cpf: gerarCpf(),
        nome: "Outro Adotante Match",
        endereco: "Rua do Outro Adotante, 456",
        tipo_residencia: "APARTAMENTO",
        possui_animais: false,
        quantidade_animais: 0,
      },
    });

    idOutroAdotante = outroAdotante.id_adotante;

    const animal = await prismaTest.animal.create({
      data: {
        tipo: "Cachorro",
        raca: "Vira-lata",
        detalhes: "Animal utilizado nos testes de Match.",
        id_instituicao: idInstituicao,
      },
    });

    idAnimal = animal.id_animal;

    const outroAnimal = await prismaTest.animal.create({
      data: {
        tipo: "Gato",
        raca: "Siamês",
        detalhes: "Segundo animal utilizado nos testes.",
        id_instituicao: idInstituicao,
      },
    });

    idOutroAnimal = outroAnimal.id_animal;

    const animalOutraInstituicao = await prismaTest.animal.create({
      data: {
        tipo: "Cachorro",
        raca: "Labrador",
        detalhes: "Animal de outra instituição.",
        id_instituicao: idOutraInstituicao,
      },
    });

    idAnimalOutraInstituicao = animalOutraInstituicao.id_animal;

    const animalJaAprovado = await prismaTest.animal.create({
      data: {
        tipo: "Cachorro",
        raca: "Golden Retriever",
        detalhes:
          "Animal utilizado no teste de criação com adoção aprovada.",
        id_instituicao: idInstituicao,
      },
    });

    idAnimalJaAprovado = animalJaAprovado.id_animal;

    const animalAprovacao = await prismaTest.animal.create({
      data: {
        tipo: "Gato",
        raca: "Persa",
        detalhes: "Animal utilizado para testar aprovação duplicada.",
        id_instituicao: idInstituicao,
      },
    });

    idAnimalAprovacao = animalAprovacao.id_animal;

    tokenAdmin = await fazerLogin(
      `admin-match-${sufixo}@teste.com`
    );

    tokenInstituicao = await fazerLogin(
      `instituicao-match-${sufixo}@teste.com`
    );

    tokenOutraInstituicao = await fazerLogin(
      `outra-instituicao-match-${sufixo}@teste.com`
    );

    tokenAdotante = await fazerLogin(
      `adotante-match-${sufixo}@teste.com`
    );

    const match = await prismaTest.match.create({
      data: {
        id_adotante: idAdotante,
        id_animal: idAnimal,
      },
    });

    idMatch = match.id_match;

    const matchOutraInstituicao = await prismaTest.match.create({
      data: {
        id_adotante: idOutroAdotante,
        id_animal: idAnimalOutraInstituicao,
      },
    });

    idMatchOutraInstituicao = matchOutraInstituicao.id_match;

    const matchAprovacao1 = await prismaTest.match.create({
      data: {
        id_adotante: idAdotante,
        id_animal: idAnimalAprovacao,
      },
    });

    idMatchAprovacao1 = matchAprovacao1.id_match;

    const matchAprovacao2 = await prismaTest.match.create({
      data: {
        id_adotante: idOutroAdotante,
        id_animal: idAnimalAprovacao,
      },
    });

    idMatchAprovacao2 = matchAprovacao2.id_match;
  });

  describe("Autenticação e permissões", () => {
    it("não deve permitir criar Match sem autenticação", async () => {
      const resposta = await request(app)
        .post("/matches")
        .send({ id_adotante: idAdotante, id_animal: idAnimal });

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir listar Matches sem autenticação", async () => {
      const resposta = await request(app).get("/matches");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir buscar Match sem autenticação", async () => {
      const resposta = await request(app).get(`/matches/${idMatch}`);

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir atualizar status sem autenticação", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir que uma instituição crie Match", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({
          id_adotante: idAdotante,
          id_animal: idAnimal,
        });

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que um adotante atualize status", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(403);
    });
  });

  describe("Criação", () => {
    it("deve permitir que um administrador crie Match", async () => {
      const resposta = await criarMatch(idAdotante, idOutroAnimal);

      expect(resposta.status).toBe(201);
      expect(resposta.body.id_adotante).toBe(idAdotante);
      expect(resposta.body.id_animal).toBe(idOutroAnimal);
      expect(resposta.body.status).toBe("PENDENTE");
    });

    it("deve permitir que um adotante crie Match", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({ id_animal: idOutroAnimal });

      expect(resposta.status).toBe(201);
      expect(resposta.body.id_adotante).toBe(idAdotante);
      expect(resposta.body.id_animal).toBe(idOutroAnimal);
    });

    it("não deve permitir que adotante escolha outro adotante", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({
          id_adotante: idOutroAdotante,
          id_animal: idOutroAnimal,
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.id_adotante).toBe(idAdotante);
      expect(resposta.body.id_adotante).not.toBe(idOutroAdotante);
    });

    it("não deve criar Match sem informar animal", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ id_adotante: idAdotante });

      expect(resposta.status).toBe(400);
    });

    it("não deve criar Match com ID de animal inválido", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_adotante: idAdotante,
          id_animal: -1,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve criar Match com ID de adotante inválido", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_adotante: -1,
          id_animal: idOutroAnimal,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve criar Match com ID de animal decimal", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          id_adotante: idAdotante,
          id_animal: 1.5,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve criar Match sem informar adotante para ADMIN", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ id_animal: idOutroAnimal });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("Adotante não informado.");
    });

    it("não deve criar Match para adotante inexistente", async () => {
      const resposta = await criarMatch(999999999, idOutroAnimal);

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("Adotante não encontrado.");
    });

    it("não deve criar Match para animal inexistente", async () => {
      const resposta = await criarMatch(idAdotante, 999999999);

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("Animal não encontrado.");
    });

    it("não deve criar Match para animal de outra instituição", async () => {
      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({ id_animal: idAnimalOutraInstituicao });

      expect(resposta.status).toBe(403);
    });

    it("não deve criar Match para animal que já possui adoção aprovada", async () => {
      await prismaTest.match.create({
        data: {
          id_adotante: idAdotante,
          id_animal: idAnimalJaAprovado,
          status: "APROVADO",
        },
      });

      const resposta = await criarMatch(
        idOutroAdotante,
        idAnimalJaAprovado
      );

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe(
        "Este animal já possui uma adoção aprovada."
      );
    });

    it("deve retornar 403 quando adotante não possui vínculo com perfil", async () => {
      const token = jwt.sign(
        {
          id_usuario: 999999,
          tipo: "ADOTANTE",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET
      );

      const resposta = await request(app)
        .post("/matches")
        .set("Authorization", `Bearer ${token}`)
        .send({ id_animal: idOutroAnimal });

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Usuário não vinculado a um adotante."
      );
    });
  });

  describe("Listagem", () => {
    it("deve permitir que ADMIN liste todos os Matches", async () => {
      const resposta = await request(app)
        .get("/matches")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatch
        )
      ).toBe(true);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatchOutraInstituicao
        )
      ).toBe(true);
    });

    it("deve permitir que instituição liste apenas Matches dos seus animais", async () => {
      const resposta = await request(app)
        .get("/matches")
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatch
        )
      ).toBe(true);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatchOutraInstituicao
        )
      ).toBe(false);
    });

    it("deve permitir que adotante liste apenas seus próprios Matches", async () => {
      const resposta = await request(app)
        .get("/matches")
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatch
        )
      ).toBe(true);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatchOutraInstituicao
        )
      ).toBe(false);
    });

    it("não deve permitir que outra instituição visualize Matches de instituição diferente", async () => {
      const resposta = await request(app)
        .get("/matches")
        .set("Authorization", `Bearer ${tokenOutraInstituicao}`);

      expect(resposta.status).toBe(200);

      expect(
        resposta.body.some(
          (match: { id_match: number }) =>
            match.id_match === idMatch
        )
      ).toBe(false);
    });

    it("deve retornar 403 quando instituição não possui vínculo", async () => {
      const token = jwt.sign(
        {
          id_usuario: 999999,
          tipo: "INSTITUICAO",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET
      );

      const resposta = await request(app)
        .get("/matches")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Usuário não vinculado a uma instituição."
      );
    });

    it("deve retornar 403 quando adotante não possui vínculo", async () => {
      const token = jwt.sign(
        {
          id_usuario: 999999,
          tipo: "ADOTANTE",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET
      );

      const resposta = await request(app)
        .get("/matches")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Usuário não vinculado a um adotante."
      );
    });
  });

  describe("Busca por ID", () => {
    it("deve permitir que ADMIN busque Match por ID", async () => {
      const resposta = await request(app)
        .get(`/matches/${idMatch}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_match).toBe(idMatch);
    });

    it("deve permitir que instituição busque Match dos seus animais", async () => {
      const resposta = await request(app)
        .get(`/matches/${idMatch}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_match).toBe(idMatch);
    });

    it("deve permitir que adotante busque seu próprio Match", async () => {
      const resposta = await request(app)
        .get(`/matches/${idMatch}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_match).toBe(idMatch);
    });

    it("não deve permitir que adotante busque Match de outro adotante", async () => {
      const resposta = await request(app)
        .get(`/matches/${idMatchOutraInstituicao}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(404);
    });

    it("não deve permitir que instituição busque Match de outra instituição", async () => {
      const resposta = await request(app)
        .get(`/matches/${idMatchOutraInstituicao}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(404);
    });

    it("não deve buscar Match com ID inválido", async () => {
      const resposta = await request(app)
        .get("/matches/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve buscar Match com ID negativo", async () => {
      const resposta = await request(app)
        .get("/matches/-1")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve buscar Match inexistente", async () => {
      const resposta = await request(app)
        .get("/matches/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(404);
    });

    it("não deve buscar Match com ID decimal", async () => {
      const resposta = await request(app)
        .get("/matches/1.5")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("ID inválido.");
    });

    it("deve retornar 403 quando instituição não possui vínculo na busca", async () => {
      const token = jwt.sign(
        {
          id_usuario: 999999,
          tipo: "INSTITUICAO",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET
      );

      const resposta = await request(app)
        .get(`/matches/${idMatch}`)
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Usuário não vinculado a uma instituição."
      );
    });

    it("deve retornar 403 quando adotante não possui vínculo na busca", async () => {
      const token = jwt.sign(
        {
          id_usuario: 999999,
          tipo: "ADOTANTE",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET
      );

      const resposta = await request(app)
        .get(`/matches/${idMatch}`)
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Usuário não vinculado a um adotante."
      );
    });
  });

  describe("Atualização de status", () => {
    it("deve permitir que ADMIN atualize o status", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "EM_ANDAMENTO" });

      expect(resposta.status).toBe(200);
      expect(resposta.body.status).toBe("EM_ANDAMENTO");
    });

    it("deve permitir que instituição atualize status de Match dos seus animais", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({ status: "CANCELADO" });

      expect(resposta.status).toBe(200);
      expect(resposta.body.status).toBe("CANCELADO");
    });

    it("não deve permitir que instituição atualize Match de outra instituição", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatchOutraInstituicao}/status`)
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({ status: "CANCELADO" });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("Match não encontrado.");
    });

    it("não deve atualizar status inválido", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "RECUSADO" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar status sem informar status", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({});

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar status com ID inválido", async () => {
      const resposta = await request(app)
        .patch("/matches/abc/status")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar status de Match inexistente", async () => {
      const resposta = await request(app)
        .patch("/matches/999999999/status")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(400);
    });

    it("deve permitir aprovar um Match quando não existe outra adoção aprovada", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatchAprovacao1}/status`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(200);
      expect(resposta.body.status).toBe("APROVADO");
    });

    it("não deve aprovar outro Match do mesmo animal", async () => {
      const resposta = await request(app)
        .patch(`/matches/${idMatchAprovacao2}/status`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe(
        "Este animal já possui uma adoção aprovada."
      );
    });

    it("deve retornar 403 quando instituição não possui vínculo na atualização", async () => {
      const token = jwt.sign(
        {
          id_usuario: 999999,
          tipo: "INSTITUICAO",
          id_instituicao: null,
          id_adotante: null,
        },
        JWT_SECRET
      );

      const resposta = await request(app)
        .patch(`/matches/${idMatch}/status`)
        .set("Authorization", `Bearer ${token}`)
        .send({ status: "CANCELADO" });

      expect(resposta.status).toBe(403);
      expect(resposta.body.erro).toBe(
        "Usuário não vinculado a uma instituição."
      );
    });

    it("não deve atualizar status com ID decimal", async () => {
      const resposta = await request(app)
        .patch("/matches/1.5/status")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ status: "APROVADO" });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("ID inválido.");
    });
  });
});
