
import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { prismaTest } from "./helpers/prisma-test.js";
import { describe, it, expect } from "vitest";
import request from "supertest";
import app from "../src/app.js";

function calcularDigito(numero: string, pesos: number[]): number {
  const soma = numero
    .split("")
    .reduce((total, digito, indice) => {
      return total + Number(digito) * pesos[indice];
    }, 0);

  const resto = soma % 11;

  return resto < 2 ? 0 : 11 - resto;
}

const cpfsUtilizados = new Set<string>();
const cnpjsUtilizados = new Set<string>();

function gerarCPFValido(): string {
  let cpf: string;

  do {
    const base = String(randomInt(100000000, 999999999));

    const primeiroDigito = calcularDigito(
      base,
      [10, 9, 8, 7, 6, 5, 4, 3, 2]
    );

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

function gerarCNPJValido(): string {
  let cnpj: string;

  do {
    const base = String(randomInt(10000000000000, 99999999999999))
      .slice(0, 12);

    const primeiroDigito = calcularDigito(
      base,
      [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
    );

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

describe("Instituições", () => {
  const cnpjTeste = gerarCNPJValido();

  it("não deve permitir listar instituições sem autenticação", async () => {
    const resposta = await request(app).get("/instituicoes");

    expect(resposta.status).toBe(401);
  });

  it("deve permitir listar instituições com token de ADMIN", async () => {
    const email = "admin-instituicao-teste@email.com";
    const senha = "Senha123456";
    const senhaHash = await bcrypt.hash(senha, 10);

    await prismaTest.usuario.upsert({
      where: { email },
      update: { senha: senhaHash, tipo: "ADMIN" },
      create: {
        nome: "Admin de Teste",
        email,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const resposta = await request(app)
      .get("/instituicoes")
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(login.status).toBe(200);
    expect(resposta.status).toBe(200);
  });

  it("deve cadastrar uma instituição com dados válidos", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";
    const senhaHash = await bcrypt.hash(senha, 10);

    await prismaTest.usuario.upsert({
      where: { email },
      update: { senha: senhaHash, tipo: "ADMIN" },
      create: {
        nome: "Administrador de Teste",
        email,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const resposta = await request(app)
      .post("/instituicoes")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        cnpj: cnpjTeste,
        razao_social: "Instituição Teste",
        endereco: "Rua de Teste, 123",
        foto: "https://exemplo.com/foto.jpg",
      });

    expect(login.status).toBe(200);
    expect(resposta.status).toBe(201);
    expect(resposta.body.razao_social).toBe("Instituição Teste");
  });

  it("não deve cadastrar instituição com CNPJ inválido", async () => {
    const login = await request(app)
      .post("/auth/login")
      .send({
        email: "admin-cadastro-instituicao@email.com",
        senha: "Senha123456",
      });

    const resposta = await request(app)
      .post("/instituicoes")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        cnpj: "123",
        razao_social: "Instituição Teste",
        endereco: "Rua de Teste, 123",
      });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar instituição sem razão social", async () => {
    const login = await request(app)
      .post("/auth/login")
      .send({
        email: "admin-cadastro-instituicao@email.com",
        senha: "Senha123456",
      });

    const resposta = await request(app)
      .post("/instituicoes")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        cnpj: "98765432000199",
        endereco: "Rua de Teste, 123",
      });

    expect(resposta.status).toBe(400);
  });

  it("deve buscar uma instituição pelo ID", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const instituicao = await prismaTest.instituicao.findUnique({
      where: { cnpj: cnpjTeste },
    });

    expect(instituicao).not.toBeNull();

    const resposta = await request(app)
      .get(`/instituicoes/${instituicao!.id_instituicao}`)
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body.id_instituicao).toBe(
      instituicao!.id_instituicao
    );
  });

  it("não deve encontrar instituição com ID inexistente", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const resposta = await request(app)
      .get("/instituicoes/999999")
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(resposta.status).toBe(404);
  });

  it("não deve buscar instituição sem autenticação", async () => {
    const resposta = await request(app).get("/instituicoes/1");

    expect(resposta.status).toBe(401);
  });

  it("deve excluir uma instituição existente", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const instituicao = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCNPJValido(),
        razao_social: "Instituição para Exclusão",
        endereco: "Rua de Teste, 456",
      },
    });

    const resposta = await request(app)
      .delete(`/instituicoes/${instituicao.id_instituicao}`)
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(resposta.status).toBe(204);

    const instituicaoExcluida = await prismaTest.instituicao.findUnique({
      where: {
        id_instituicao: instituicao.id_instituicao,
      },
    });

    expect(instituicaoExcluida).toBeNull();
  });

  it("não deve excluir instituição com ID inexistente", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const resposta = await request(app)
      .delete("/instituicoes/999999")
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(resposta.status).toBe(400);
  });

  it("não deve permitir excluir instituição sem autenticação", async () => {
    const resposta = await request(app).delete("/instituicoes/1");

    expect(resposta.status).toBe(401);
  });

  it("deve atualizar uma instituição existente", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const instituicao = await prismaTest.instituicao.findUnique({
      where: { cnpj: cnpjTeste },
    });

    expect(instituicao).not.toBeNull();

    const resposta = await request(app)
      .put(`/instituicoes/${instituicao!.id_instituicao}`)
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        razao_social: "Instituição Atualizada",
      });

    expect(resposta.status).toBe(200);
    expect(resposta.body.razao_social).toBe("Instituição Atualizada");
  });

  it("não deve atualizar instituição com ID inexistente", async () => {
    const email = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const resposta = await request(app)
      .put("/instituicoes/999999")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        razao_social: "Instituição Atualizada",
      });

    expect(resposta.status).toBe(400);
  });

  it("não deve permitir que uma instituição atualize dados de instituição", async () => {
    const emailAdmin = "admin-cadastro-instituicao@email.com";
    const senha = "Senha123456";

    const loginAdmin = await request(app)
      .post("/auth/login")
      .send({ email: emailAdmin, senha });

    const instituicao = await prismaTest.instituicao.findUnique({
      where: { cnpj: cnpjTeste },
    });

    expect(instituicao).not.toBeNull();

    const emailInstituicao = "usuario-instituicao-teste@email.com";
    const senhaHash = await bcrypt.hash(senha, 10);

    await prismaTest.usuario.upsert({
      where: { email: emailInstituicao },
      update: {
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: instituicao!.id_instituicao,
      },
      create: {
        nome: "Usuário Instituição",
        email: emailInstituicao,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: instituicao!.id_instituicao,
      },
    });

    const loginInstituicao = await request(app)
      .post("/auth/login")
      .send({ email: emailInstituicao, senha });

    const resposta = await request(app)
      .put(`/instituicoes/${instituicao!.id_instituicao}`)
      .set("Authorization", `Bearer ${loginInstituicao.body.token}`)
      .send({
        razao_social: "Tentativa de Alteração",
      });

    expect(loginAdmin.status).toBe(200);
    expect(loginInstituicao.status).toBe(200);
    expect(resposta.status).toBe(403);
  });

  it("não deve permitir que uma instituição exclua uma instituição", async () => {
    const senha = "Senha123456";
    const email = "usuario-instituicao-teste@email.com";

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    const instituicao = await prismaTest.instituicao.findUnique({
      where: { cnpj: cnpjTeste },
    });

    expect(login.status).toBe(200);
    expect(instituicao).not.toBeNull();

    const resposta = await request(app)
      .delete(`/instituicoes/${instituicao!.id_instituicao}`)
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(resposta.status).toBe(403);

    const instituicaoAposTentativa = await prismaTest.instituicao.findUnique({
      where: { cnpj: cnpjTeste },
    });

    expect(instituicaoAposTentativa).not.toBeNull();
  });

  it("não deve permitir que um adotante cadastre uma instituição", async () => {
    const email = `adotante-${Date.now()}@email.com`;
    const senha = "Senha123456";
    const cpf = gerarCPFValido();

    const cadastro = await request(app)
      .post("/auth/registrar-adotante")
      .send({
        nome: "Adotante de Teste",
        email,
        senha,
        cpf,
        endereco: "Rua de Teste, 123",
        tipo_residencia: "CASA",
        possui_animais: false,
        quantidade_animais: 0,
      });

    expect(cadastro.status).toBe(201);

    const login = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    expect(login.status).toBe(200);

    const resposta = await request(app)
      .post("/instituicoes")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        cnpj: gerarCNPJValido(),
        razao_social: "Instituição Não Autorizada",
        endereco: "Rua de Teste, 123",
      });

    expect(resposta.status).toBe(403);
  });
});
