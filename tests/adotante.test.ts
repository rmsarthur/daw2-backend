import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { describe, it, expect, beforeAll } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { prismaTest } from "./helpers/prisma-test.js";

describe("Adotantes", () => {
  const sufixo = Date.now().toString();
  const senha = "Senha123456";

  const cpfsUtilizados = new Set<string>();

                                                   
  const gerarCpfTeste = (): string => {
    let cpf = "";

    do {
      const base = randomInt(0, 1_000_000_000)
        .toString()
        .padStart(9, "0");

      const calcularDigito = (numero: string, pesoInicial: number) => {
        let soma = 0;

        for (let i = 0; i < numero.length; i++) {
          soma += Number(numero[i]) * (pesoInicial - i);
        }

        const resto = soma % 11;
        return resto < 2 ? 0 : 11 - resto;
      };

      const primeiroDigito = calcularDigito(base, 10);
      const segundoDigito = calcularDigito(
        base + primeiroDigito,
        11
      );

      cpf = `${base}${primeiroDigito}${segundoDigito}`;
    } while (
      /^(\d)\1{10}$/.test(cpf) ||
      cpfsUtilizados.has(cpf)
    );

    cpfsUtilizados.add(cpf);

    return cpf;
  };

  let tokenAdmin: string;
  let tokenInstituicao: string;
  let tokenAdotante: string;

  let idAdotante: number;
  let cpfAdotante: string;
  let cpfDuplicado: string;

  function dadosAdotante(cpf: string) {
    return {
      cpf,
      nome: `Adotante Teste ${sufixo}`,
      endereco: "Rua de Teste, 123",
      tipo_residencia: "CASA",
      possui_animais: false,
      quantidade_animais: 0,
    };
  }

  async function cadastrarAdotante(cpf: string) {
    return request(app)
      .post("/adotantes")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send(dadosAdotante(cpf));
  }

  beforeAll(async () => {
    const senhaHash = await bcrypt.hash(senha, 10);

                                  
    await prismaTest.usuario.create({
      data: {
        nome: "Administrador Adotante",
        email: `admin-adotante-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

                                                
    const instituicao = await prismaTest.instituicao.create({
      data: {
        cnpj: sufixo.slice(-14).padStart(14, "0"),
        razao_social: `Instituição Adotante ${sufixo}`,
        endereco: "Rua da Instituição, 123",
      },
    });

    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Instituição",
        email: `instituicao-adotante-${sufixo}@teste.com`,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: instituicao.id_instituicao,
      },
    });

                                               
    const cadastroUsuarioAdotante = await request(app)
      .post("/auth/registrar-adotante")
      .send({
        nome: "Adotante Usuário",
        email: `usuario-adotante-${sufixo}@teste.com`,
        senha,
        cpf: gerarCpfTeste(),
        endereco: "Rua do Usuário, 456",
        tipo_residencia: "CASA",
        possui_animais: false,
        quantidade_animais: 0,
      });

    expect(cadastroUsuarioAdotante.status).toBe(201);

                      
    const [loginAdmin, loginInstituicao, loginAdotante] =
      await Promise.all([
        request(app).post("/auth/login").send({
          email: `admin-adotante-${sufixo}@teste.com`,
          senha,
        }),
        request(app).post("/auth/login").send({
          email: `instituicao-adotante-${sufixo}@teste.com`,
          senha,
        }),
        request(app).post("/auth/login").send({
          email: `usuario-adotante-${sufixo}@teste.com`,
          senha,
        }),
      ]);

    expect(loginAdmin.status).toBe(200);
    expect(loginInstituicao.status).toBe(200);
    expect(loginAdotante.status).toBe(200);

    tokenAdmin = loginAdmin.body.token;
    tokenInstituicao = loginInstituicao.body.token;
    tokenAdotante = loginAdotante.body.token;

                                                        
    cpfAdotante = gerarCpfTeste();
    cpfDuplicado = gerarCpfTeste();

    const cadastro = await cadastrarAdotante(cpfAdotante);

    expect(cadastro.status).toBe(201);
    idAdotante = cadastro.body.id_adotante;

    const segundoCadastro = await cadastrarAdotante(cpfDuplicado);

    expect(segundoCadastro.status).toBe(201);
  });

  describe("Autenticação e permissões", () => {
    it("não deve permitir cadastrar adotante sem autenticação", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .send(dadosAdotante("12345678901"));

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir listar adotantes sem autenticação", async () => {
      const resposta = await request(app).get("/adotantes");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir buscar adotante sem autenticação", async () => {
      const resposta = await request(app).get("/adotantes/1");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir atualizar adotante sem autenticação", async () => {
      const resposta = await request(app)
        .put("/adotantes/1")
        .send({ nome: "Nome atualizado" });

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir excluir adotante sem autenticação", async () => {
      const resposta = await request(app).delete("/adotantes/1");

      expect(resposta.status).toBe(401);
    });

    it("não deve permitir que uma instituição cadastre adotante", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send(dadosAdotante("12345678902"));

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que um adotante cadastre outro adotante", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send(dadosAdotante("12345678903"));

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que uma instituição liste adotantes", async () => {
      const resposta = await request(app)
        .get("/adotantes")
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que um adotante liste adotantes", async () => {
      const resposta = await request(app)
        .get("/adotantes")
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que uma instituição busque adotante", async () => {
      const resposta = await request(app)
        .get(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que um adotante busque outro adotante", async () => {
      const resposta = await request(app)
        .get(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que uma instituição atualize adotante", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`)
        .send({ nome: "Nome não autorizado" });

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que um adotante atualize outro adotante", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdotante}`)
        .send({ nome: "Nome não autorizado" });

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que uma instituição exclua adotante", async () => {
      const resposta = await request(app)
        .delete(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenInstituicao}`);

      expect(resposta.status).toBe(403);
    });

    it("não deve permitir que um adotante exclua outro adotante", async () => {
      const resposta = await request(app)
        .delete(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdotante}`);

      expect(resposta.status).toBe(403);
    });
  });

  describe("Cadastro", () => {
    it("deve permitir que um administrador cadastre adotante", async () => {
      const cpf = gerarCpfTeste();

      const resposta = await cadastrarAdotante(cpf);

      expect(resposta.status).toBe(201);
      expect(resposta.body.cpf).toBe(cpf);
      expect(resposta.body.nome).toBe(`Adotante Teste ${sufixo}`);
    });

    it("não deve cadastrar adotante sem CPF", async () => {
      const dados = dadosAdotante("12345678904");
      const { cpf, ...dadosSemCpf } = dados;

      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send(dadosSemCpf);

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com CPF menor que 11 caracteres", async () => {
      const resposta = await cadastrarAdotante("1234567890");

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com CPF maior que 11 caracteres", async () => {
      const resposta = await cadastrarAdotante("123456789012");

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante sem nome", async () => {
      const dados = dadosAdotante("12345678905");
      const { nome, ...dadosSemNome } = dados;

      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send(dadosSemNome);

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com nome vazio", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678906"),
          nome: "",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com nome maior que 200 caracteres", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678907"),
          nome: "A".repeat(201),
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante sem endereço", async () => {
      const dados = dadosAdotante("12345678908");
      const { endereco, ...dadosSemEndereco } = dados;

      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send(dadosSemEndereco);

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com endereço vazio", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678909"),
          endereco: "",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com tipo de residência inválido", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678910"),
          tipo_residencia: "FAZENDA",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com possui_animais diferente de boolean", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678911"),
          possui_animais: "não",
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com quantidade de animais negativa", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678912"),
          quantidade_animais: -1,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve cadastrar adotante com quantidade de animais decimal", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678913"),
          quantidade_animais: 1.5,
        });

      expect(resposta.status).toBe(400);
    });

    it("não deve permitir quantidade diferente de zero quando não possui animais", async () => {
      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante("12345678914"),
          possui_animais: false,
          quantidade_animais: 2,
        });

      expect(resposta.status).toBe(400);
    });

    it("deve permitir cadastrar adotante que possui animais", async () => {
      const cpf = gerarCpfTeste();

      const resposta = await request(app)
        .post("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          ...dadosAdotante(cpf),
          possui_animais: true,
          quantidade_animais: 2,
          tipos_animais: "Cachorro e gato",
        });

      expect(resposta.status).toBe(201);
      expect(resposta.body.possui_animais).toBe(true);
      expect(resposta.body.quantidade_animais).toBe(2);
    });

    it("não deve permitir cadastrar CPF já existente", async () => {
      const resposta = await cadastrarAdotante(cpfAdotante);

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe(
        "Já existe um adotante com esse CPF."
      );
    });
  });

  describe("Listagem", () => {
    it("deve permitir que um administrador liste os adotantes", async () => {
      const resposta = await request(app)
        .get("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(Array.isArray(resposta.body)).toBe(true);
    });

    it("deve retornar o adotante cadastrado na listagem", async () => {
      const resposta = await request(app)
        .get("/adotantes")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);

      expect(
        resposta.body.some(
          (adotante: { id_adotante: number }) =>
            adotante.id_adotante === idAdotante
        )
      ).toBe(true);
    });
  });

  describe("Busca por ID", () => {
    it("deve buscar adotante pelo ID", async () => {
      const resposta = await request(app)
        .get(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(200);
      expect(resposta.body.id_adotante).toBe(idAdotante);
      expect(resposta.body.cpf).toBe(cpfAdotante);
    });

    it("não deve buscar adotante com ID inválido", async () => {
      const resposta = await request(app)
        .get("/adotantes/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve buscar adotante com ID negativo", async () => {
      const resposta = await request(app)
        .get("/adotantes/-1")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve buscar adotante inexistente", async () => {
      const resposta = await request(app)
        .get("/adotantes/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(404);
    });
  });

  describe("Atualização", () => {
    it("deve permitir atualizar o nome do adotante", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ nome: "Nome Atualizado" });

      expect(resposta.status).toBe(200);
      expect(resposta.body.nome).toBe("Nome Atualizado");
    });

    it("deve permitir atualizar o endereço do adotante", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ endereco: "Novo endereço, 456" });

      expect(resposta.status).toBe(200);
      expect(resposta.body.endereco).toBe("Novo endereço, 456");
    });

    it("deve permitir atualizar o tipo de residência", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ tipo_residencia: "APARTAMENTO" });

      expect(resposta.status).toBe(200);
      expect(resposta.body.tipo_residencia).toBe("APARTAMENTO");
    });

    it("deve permitir atualizar a quantidade de animais", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({
          possui_animais: true,
          quantidade_animais: 2,
        });

      expect(resposta.status).toBe(200);
      expect(resposta.body.quantidade_animais).toBe(2);
    });

    it("não deve atualizar adotante com CPF já pertencente a outro", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ cpf: cpfDuplicado });

      expect(resposta.status).toBe(400);
      expect(resposta.body.erro).toBe(
        "Esse CPF já pertence a outro adotante."
      );
    });

    it("deve permitir manter o próprio CPF durante atualização", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ cpf: cpfAdotante });

      expect(resposta.status).toBe(200);
      expect(resposta.body.cpf).toBe(cpfAdotante);
    });

    it("não deve atualizar adotante com CPF inválido", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ cpf: "123" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar adotante com nome vazio", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ nome: "" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar adotante com quantidade negativa", async () => {
      const resposta = await request(app)
        .put(`/adotantes/${idAdotante}`)
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ quantidade_animais: -1 });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar adotante com ID inválido", async () => {
      const resposta = await request(app)
        .put("/adotantes/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ nome: "Nome Atualizado" });

      expect(resposta.status).toBe(400);
    });

    it("não deve atualizar adotante inexistente", async () => {
      const resposta = await request(app)
        .put("/adotantes/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`)
        .send({ nome: "Nome Atualizado" });

      expect(resposta.status).toBe(400);
    });
  });

  describe("Exclusão", () => {
    it("deve permitir que um administrador exclua adotante", async () => {
      const cpf = gerarCpfTeste();

      const cadastro = await cadastrarAdotante(cpf);
      expect(cadastro.status).toBe(201);

      const id = cadastro.body.id_adotante;

      const resposta = await request(app)
        .delete(`/adotantes/${id}`)
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(204);

      const adotante = await prismaTest.adotante.findUnique({
        where: { id_adotante: id },
      });

      expect(adotante).toBeNull();
    });

    it("não deve excluir adotante com ID inválido", async () => {
      const resposta = await request(app)
        .delete("/adotantes/abc")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });

    it("não deve excluir adotante inexistente", async () => {
      const resposta = await request(app)
        .delete("/adotantes/999999999")
        .set("Authorization", `Bearer ${tokenAdmin}`);

      expect(resposta.status).toBe(400);
    });
  });
});
