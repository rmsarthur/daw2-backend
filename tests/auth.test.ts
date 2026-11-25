
import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../src/app.js";
import { prismaTest } from "./helpers/prisma-test.js";

function calcularDigito(base: string, pesos: number[]): number {
  const soma = base
    .split("")
    .reduce((total, digito, index) => {
      return total + Number(digito) * pesos[index];
    }, 0);

  const resto = soma % 11;
  return resto < 2 ? 0 : 11 - resto;
}

function gerarCPFValido(): string {
  const base = `${Date.now()}${Math.floor(Math.random() * 1000)}`
    .slice(-9)
    .padStart(9, "0");

  const primeiro = calcularDigito(
    base,
    [10, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  const segundo = calcularDigito(
    base + primeiro,
    [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  return base + primeiro + segundo;
}

function gerarCNPJValido(): string {
  const base = `${Date.now()}${Math.floor(Math.random() * 10000)}`
    .slice(-12)
    .padStart(12, "0");

  const primeiro = calcularDigito(
    base,
    [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  const segundo = calcularDigito(
    base + primeiro,
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  return base + primeiro + segundo;
}

describe("Autenticação", () => {
  const email = "admin-teste@email.com";
  const senha = "Senha123456";

  let idInstituicao: number;
  let emailInstituicao: string;
  let emailAdotante: string;
  let cpfAdotante: string;

  const sufixo = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  async function obterTokenAdmin() {
    const resposta = await request(app)
      .post("/auth/login")
      .send({ email, senha });

    return resposta.body.token as string;
  }

  beforeAll(async () => {
    const senhaHash = await bcrypt.hash(senha, 10);

    await prismaTest.usuario.upsert({
      where: { email },
      update: {
        senha: senhaHash,
        tipo: "ADMIN",
        id_instituicao: null,
      },
      create: {
        nome: "Administrador de Teste",
        email,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

    const instituicao = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCNPJValido(),
        razao_social: "Instituição de Teste da Autenticação",
        endereco: "Rua de Teste, 123",
      },
    });

    idInstituicao = instituicao.id_instituicao;

    emailInstituicao = `instituicao${sufixo}@email.com`;

    const senhaInstituicaoHash = await bcrypt.hash(senha, 10);

    await prismaTest.usuario.create({
      data: {
        nome: "Usuário da Instituição",
        email: emailInstituicao,
        senha: senhaInstituicaoHash,
        tipo: "INSTITUICAO",
        id_instituicao: idInstituicao,
      },
    });

    emailAdotante = `adotante${sufixo}@email.com`;
    cpfAdotante = gerarCPFValido();
  });

          

  describe("Login", () => {
    it("deve realizar login com credenciais válidas de ADMIN", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({ email, senha });

      expect(resposta.status).toBe(200);
      expect(resposta.body.token).toBeDefined();
      expect(resposta.body.usuario.email).toBe(email);
      expect(resposta.body.usuario.tipo).toBe("ADMIN");
      expect(resposta.body.usuario.id_adotante).toBeNull();
    });

    it("não deve realizar login com senha incorreta", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email,
          senha: "senha-incorreta",
        });

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe("E-mail ou senha incorretos.");
    });

    it("não deve realizar login com e-mail inexistente", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email: `inexistente${sufixo}@email.com`,
          senha,
        });

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe("E-mail ou senha incorretos.");
    });

    it("não deve realizar login sem e-mail", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({ senha });

      expect(resposta.status).toBe(400);
    });

    it("não deve realizar login sem senha", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({ email });

      expect(resposta.status).toBe(400);
    });

    it("não deve realizar login com e-mail inválido", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email: "email-invalido",
          senha,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve realizar login com senha vazia", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email,
          senha: "",
        });

      expect(resposta.status).toBe(400);
    });

    it("deve realizar login de usuário de instituição", async () => {
      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email: emailInstituicao,
          senha,
        });

      expect(resposta.status).toBe(200);
      expect(resposta.body.token).toBeDefined();
      expect(resposta.body.usuario.tipo).toBe("INSTITUICAO");
      expect(resposta.body.usuario.id_instituicao).toBe(idInstituicao);
    });

    it("deve cadastrar e realizar login de adotante", async () => {
      const respostaCadastro = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          nome: "Adotante de Teste",
          email: emailAdotante,
          senha,
          cpf: cpfAdotante,
          endereco: "Rua de Teste, 456",
          tipo_residencia: "CASA",
          possui_animais: true,
          quantidade_animais: 2,
          tipos_animais: "Cachorros",
        });

      expect(respostaCadastro.status).toBe(201);

      const respostaLogin = await request(app)
        .post("/auth/login")
        .send({
          email: emailAdotante,
          senha,
        });

      expect(respostaLogin.status).toBe(200);
      expect(respostaLogin.body.token).toBeDefined();
      expect(respostaLogin.body.usuario.tipo).toBe("ADOTANTE");
      expect(respostaLogin.body.usuario.id_adotante).toBeDefined();
    });

    it("não deve realizar login de instituição sem vínculo", async () => {
      const emailSemVinculo = `sem-vinculo${sufixo}@email.com`;
      const senhaHash = await bcrypt.hash(senha, 10);

      await prismaTest.usuario.create({
        data: {
          nome: "Usuário sem Instituição",
          email: emailSemVinculo,
          senha: senhaHash,
          tipo: "INSTITUICAO",
          id_instituicao: null,
        },
      });

      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email: emailSemVinculo,
          senha,
        });

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe(
        "Conta de instituição sem instituição vinculada."
      );
    });

    it("não deve realizar login de adotante sem cadastro vinculado", async () => {
      const emailSemAdotante = `sem-adotante${sufixo}@email.com`;
      const senhaHash = await bcrypt.hash(senha, 10);

      await prismaTest.usuario.create({
        data: {
          nome: "Adotante sem Perfil",
          email: emailSemAdotante,
          senha: senhaHash,
          tipo: "ADOTANTE",
        },
      });

      const resposta = await request(app)
        .post("/auth/login")
        .send({
          email: emailSemAdotante,
          senha,
        });

      expect(resposta.status).toBe(401);
      expect(resposta.body.erro).toBe(
        "Conta de adotante sem cadastro vinculado."
      );
    });
  });

                      

  describe("Proteção de rotas", () => {
    it("não deve permitir acesso sem token", async () => {
      const resposta = await request(app).get("/animais");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir acesso com token inválido", async () => {
      const resposta = await request(app)
        .get("/animais")
        .set("Authorization", "Bearer token-invalido");

      expect(resposta.status).toBe(401);
    });

    it("deve permitir acesso com token válido de ADMIN", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .get("/animais")
        .set("Authorization", `Bearer ${token}`);

      expect(resposta.status).toBe(200);
    });
  });

                                

  describe("Cadastro de administradores", () => {
    it("deve cadastrar um administrador com dados válidos", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-admin")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "Novo Administrador",
          email: `admin${sufixo}@email.com`,
          senha: "Senha123456",
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.nome).toBe("Novo Administrador");
      expect(resposta.body.tipo).toBe("ADMIN");
      expect(resposta.body.senha).toBeUndefined();
    });

    it("não deve cadastrar administrador com e-mail duplicado", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-admin")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "Administrador Duplicado",
          email,
          senha,
        });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("E-mail já cadastrado.");
    });

    it("não deve cadastrar administrador com dados inválidos", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-admin")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "",
          email: "email-invalido",
          senha: "123",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve permitir cadastro de administrador sem autenticação", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-admin")
        .send({
          nome: "Administrador",
          email: `sem-token${sufixo}@email.com`,
          senha,
        });

      expect(resposta.status).toBe(401);
    });
  });

                                         

  describe("Cadastro de usuários de instituições", () => {
    it("deve cadastrar um usuário de instituição com dados válidos", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-instituicao")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "Novo Usuário de Instituição",
          email: `novo-instituicao${sufixo}@email.com`,
          senha,
          id_instituicao: idInstituicao,
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.nome).toBe("Novo Usuário de Instituição");
      expect(resposta.body.tipo).toBe("INSTITUICAO");
      expect(resposta.body.id_instituicao).toBe(idInstituicao);
      expect(resposta.body.senha).toBeUndefined();
    });

    it("não deve cadastrar usuário com e-mail duplicado", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-instituicao")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "Usuário Duplicado",
          email,
          senha,
          id_instituicao: idInstituicao,
        });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("E-mail já cadastrado.");
    });

    it("não deve cadastrar usuário com instituição inexistente", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-instituicao")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "Usuário sem Instituição",
          email: `inexistente${sufixo}@email.com`,
          senha,
          id_instituicao: 999999999,
        });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("Instituição não encontrada.");
    });

    it("não deve cadastrar usuário com dados inválidos", async () => {
      const token = await obterTokenAdmin();

      const resposta = await request(app)
        .post("/auth/registrar-instituicao")
        .set("Authorization", `Bearer ${token}`)
        .send({
          nome: "",
          email: "email-invalido",
          senha: "123",
          id_instituicao: -1,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve permitir cadastro de instituição sem autenticação", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-instituicao")
        .send({
          nome: "Usuário sem Token",
          email: `sem-token-instituicao${sufixo}@email.com`,
          senha,
          id_instituicao: idInstituicao,
        });

      expect(resposta.status).toBe(401);
    });
  });

                          

  describe("Cadastro de adotantes", () => {
    function obterNovoAdotante() {
      return {
        nome: "Adotante de Teste",
        email: emailAdotante,
        senha,
        cpf: cpfAdotante,
        endereco: "Rua de Teste, 456",
        tipo_residencia: "CASA" as const,
        possui_animais: true,
        quantidade_animais: 2,
        tipos_animais: "Cachorros",
      };
    }

    it("não deve cadastrar adotante com e-mail duplicado", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          cpf: gerarCPFValido(),
        });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("E-mail já cadastrado.");
    });

    it("não deve cadastrar adotante com CPF duplicado", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: `outro${sufixo}@email.com`,
        });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe("CPF já cadastrado.");
    });

    it("não deve cadastrar adotante com e-mail inválido", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: "email-invalido",
          cpf: "11111111111",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com CPF inválido", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: `cpf-invalido${sufixo}@email.com`,
          cpf: "123",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve aceitar quantidade positiva quando não possui animais", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: `quantidade1${sufixo}@email.com`,
          cpf: "22222222222",
          possui_animais: false,
          quantidade_animais: 2,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve aceitar quantidade zero quando possui animais", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: `quantidade2${sufixo}@email.com`,
          cpf: "33333333333",
          possui_animais: true,
          quantidade_animais: 0,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve aceitar tipo de residência inválido", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: `residencia${sufixo}@email.com`,
          cpf: "44444444444",
          tipo_residencia: "FAZENDA",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve aceitar senha menor que seis caracteres", async () => {
      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          email: `senha${sufixo}@email.com`,
          cpf: "55555555555",
          senha: "123",
        });

      expect(resposta.status).toBe(400);
    });

    it("deve cadastrar adotante sem animais", async () => {
      const cpfUnico = gerarCPFValido();

      const resposta = await request(app)
        .post("/auth/registrar-adotante")
        .send({
          ...obterNovoAdotante(),
          nome: "Adotante sem Animais",
          email: `sem-animais${sufixo}@email.com`,
          cpf: cpfUnico,
          possui_animais: false,
          quantidade_animais: 0,
          tipos_animais: "",
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.tipo).toBe("ADOTANTE");
    });
  });
});
