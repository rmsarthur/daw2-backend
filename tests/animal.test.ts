
import bcrypt from "bcryptjs";
import { randomInt } from "node:crypto";
import { beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import app from "../src/app.js";
import { prismaTest } from "./helpers/prisma-test.js";

describe("Animais", () => {
  const senha = "Senha123456";
  const sufixo = Date.now().toString();

  const cpfsUtilizados = new Set<string>();
  const cnpjsUtilizados = new Set<string>();

  function calcularDigito(
    numero: string,
    pesos: number[]
  ): number {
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

  function gerarCpfTeste(): string {
    let cpf: string;

    do {
      const base = randomInt(0, 1_000_000_000)
        .toString()
        .padStart(9, "0");

      const primeiroDigito = calcularDigito(
        base,
        [10, 9, 8, 7, 6, 5, 4, 3, 2]
      );

      const segundoDigito = calcularDigito(
        base + primeiroDigito,
        [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]
      );

      cpf = `${base}${primeiroDigito}${segundoDigito}`;
    } while (
      /^(\d)\1{10}$/.test(cpf) ||
      cpfsUtilizados.has(cpf)
    );

    cpfsUtilizados.add(cpf);

    return cpf;
  }

  function gerarCnpjTeste(): string {
    let cnpj: string;

    do {
      const base = randomInt(0, 1_000_000_000_000)
        .toString()
        .padStart(12, "0");

      const primeiroDigito = calcularDigito(
        base,
        [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
      );

      const segundoDigito = calcularDigito(
        base + primeiroDigito,
        [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
      );

      cnpj = `${base}${primeiroDigito}${segundoDigito}`;
    } while (
      /^(\d)\1{13}$/.test(cnpj) ||
      cnpjsUtilizados.has(cnpj)
    );

    cnpjsUtilizados.add(cnpj);

    return cnpj;
  }

  let idInstituicaoA: number;
  let idInstituicaoB: number;

  let tokenAdmin: string;
  let tokenInstituicaoA: string;
  let tokenInstituicaoB: string;
  let tokenAdotante: string;

  let idAnimalA: number;
  let idAnimalB: number;

  const emailAdmin = `admin-animal-${sufixo}@email.com`;
  const emailInstituicaoA = `instituicao-a-${sufixo}@email.com`;
  const emailInstituicaoB = `instituicao-b-${sufixo}@email.com`;
  const emailAdotante = `adotante-${sufixo}@email.com`;

  async function fazerLogin(email: string) {
    return request(app)
      .post("/auth/login")
      .send({ email, senha });
  }

  async function criarAnimal(
    token: string = tokenAdmin,
    dados: Record<string, unknown> = {}
  ) {
    return request(app)
      .post("/animais")
      .set("Authorization", `Bearer ${token}`)
      .send({
        tipo: "Cachorro",
        id_instituicao: idInstituicaoA,
        ...dados,
      });
  }

  beforeAll(async () => {
    const senhaHash = await bcrypt.hash(senha, 10);

                                                      
    const instituicaoA = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCnpjTeste(),
        razao_social: "Instituição A - Testes",
        endereco: "Rua A, 123",
      },
    });

    const instituicaoB = await prismaTest.instituicao.create({
      data: {
        cnpj: gerarCnpjTeste(),
        razao_social: "Instituição B - Testes",
        endereco: "Rua B, 456",
      },
    });

    idInstituicaoA = instituicaoA.id_instituicao;
    idInstituicaoB = instituicaoB.id_instituicao;

                                
    await prismaTest.usuario.create({
      data: {
        nome: "Administrador de Testes",
        email: emailAdmin,
        senha: senhaHash,
        tipo: "ADMIN",
      },
    });

                                             
    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Instituição A",
        email: emailInstituicaoA,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: idInstituicaoA,
      },
    });

    await prismaTest.usuario.create({
      data: {
        nome: "Usuário Instituição B",
        email: emailInstituicaoB,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao: idInstituicaoB,
      },
    });

                                     
    const cadastroAdotante = await request(app)
      .post("/auth/registrar-adotante")
      .send({
        nome: "Adotante de Testes",
        email: emailAdotante,
        senha,
        cpf: gerarCpfTeste(),
        endereco: "Rua do Adotante, 100",
        tipo_residencia: "CASA",
        possui_animais: false,
        quantidade_animais: 0,
      });

    if (cadastroAdotante.status !== 201) {
      throw new Error(
        `Falha ao criar adotante de teste: ${JSON.stringify(cadastroAdotante.body)}`
      );
    }

                           
    const loginAdmin = await fazerLogin(emailAdmin);
    const loginInstituicaoA = await fazerLogin(emailInstituicaoA);
    const loginInstituicaoB = await fazerLogin(emailInstituicaoB);
    const loginAdotante = await fazerLogin(emailAdotante);

    tokenAdmin = loginAdmin.body.token;
    tokenInstituicaoA = loginInstituicaoA.body.token;
    tokenInstituicaoB = loginInstituicaoB.body.token;
    tokenAdotante = loginAdotante.body.token;

                                                       
    const animalA = await criarAnimal(tokenAdmin, {
      raca: "Labrador",
      tipo: "Cachorro",
    });

    const animalB = await criarAnimal(tokenAdmin, {
      tipo: "Gato",
      id_instituicao: idInstituicaoB,
    });

    if (animalA.status !== 201 || animalB.status !== 201) {
      throw new Error("Falha ao criar animais de teste.");
    }

    idAnimalA = animalA.body.id_animal;
    idAnimalB = animalB.body.id_animal;
  });

                                                       
                 
                                                       

  it("não deve listar animais sem autenticação", async () => {
    const resposta = await request(app).get("/animais");

    expect(resposta.status).toBe(401);
  });

  it("não deve buscar animal sem autenticação", async () => {
    const resposta = await request(app).get(`/animais/${idAnimalA}`);

    expect(resposta.status).toBe(401);
  });

  it("não deve cadastrar animal sem autenticação", async () => {
    const resposta = await request(app)
      .post("/animais")
      .send({
        tipo: "Cachorro",
        id_instituicao: idInstituicaoA,
      });

    expect(resposta.status).toBe(401);
  });

  it("não deve atualizar animal sem autenticação", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .send({ tipo: "Gato" });

    expect(resposta.status).toBe(401);
  });

  it("não deve excluir animal sem autenticação", async () => {
    const resposta = await request(app)
      .delete(`/animais/${idAnimalA}`);

    expect(resposta.status).toBe(401);
  });

  it("não deve aceitar token inválido", async () => {
    const resposta = await request(app)
      .get("/animais")
      .set("Authorization", "Bearer token-invalido");

    expect(resposta.status).toBe(401);
  });

                                                       
             
                                                       

  it("ADMIN deve listar todos os animais", async () => {
    const resposta = await request(app)
      .get("/animais")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(200);
    expect(Array.isArray(resposta.body)).toBe(true);

    const ids = resposta.body.map(
      (animal: { id_animal: number }) => animal.id_animal
    );

    expect(ids).toContain(idAnimalA);
    expect(ids).toContain(idAnimalB);
  });

  it("INSTITUICAO deve listar somente seus animais", async () => {
    const resposta = await request(app)
      .get("/animais")
      .set("Authorization", `Bearer ${tokenInstituicaoA}`);

    expect(resposta.status).toBe(200);

    expect(
      resposta.body.every(
        (animal: { id_instituicao: number }) =>
          animal.id_instituicao === idInstituicaoA
      )
    ).toBe(true);
  });

  it("ADOTANTE deve conseguir listar animais", async () => {
    const resposta = await request(app)
      .get("/animais")
      .set("Authorization", `Bearer ${tokenAdotante}`);

    expect(resposta.status).toBe(200);
    expect(Array.isArray(resposta.body)).toBe(true);
  });

                                                       
                 
                                                       

  it("ADMIN deve buscar um animal pelo ID", async () => {
    const resposta = await request(app)
      .get(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body.id_animal).toBe(idAnimalA);
  });

  it("INSTITUICAO deve buscar seu próprio animal", async () => {
    const resposta = await request(app)
      .get(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body.id_animal).toBe(idAnimalA);
  });

  it("ADOTANTE deve buscar um animal", async () => {
    const resposta = await request(app)
      .get(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdotante}`);

    expect(resposta.status).toBe(200);
  });

  it("INSTITUICAO não deve buscar animal de outra instituição", async () => {
    const resposta = await request(app)
      .get(`/animais/${idAnimalB}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`);

    expect(resposta.status).toBe(404);
  });

  it("não deve buscar animal com ID inexistente", async () => {
    const resposta = await request(app)
      .get("/animais/999999")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(404);
  });

  it("não deve buscar animal com ID inválido", async () => {
    const resposta = await request(app)
      .get("/animais/abc")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(400);
  });

                                                       
             
                                                       

  it("ADMIN deve cadastrar animal", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      tipo: "Cachorro",
      raca: "Golden Retriever",
    });

    expect(resposta.status).toBe(201);
    expect(resposta.body.tipo).toBe("Cachorro");
    expect(resposta.body.raca).toBe("Golden Retriever");
  });

  it("INSTITUICAO deve cadastrar animal em sua própria instituição", async () => {
    const resposta = await criarAnimal(tokenInstituicaoA, {
      tipo: "Gato",
      id_instituicao: idInstituicaoB,
    });

    expect(resposta.status).toBe(201);
    expect(resposta.body.id_instituicao).toBe(idInstituicaoA);
  });

  it("não deve permitir que ADOTANTE cadastre animal", async () => {
    const resposta = await criarAnimal(tokenAdotante);

    expect(resposta.status).toBe(403);
  });

  it("não deve cadastrar animal sem tipo", async () => {
    const resposta = await request(app)
      .post("/animais")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        id_instituicao: idInstituicaoA,
      });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar animal com tipo vazio", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      tipo: "",
    });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar animal com tipo maior que 50 caracteres", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      tipo: "A".repeat(51),
    });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar animal com raça maior que 100 caracteres", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      raca: "A".repeat(101),
    });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar animal com foto maior que 500 caracteres", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      foto: "A".repeat(501),
    });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar animal com instituição inexistente", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      id_instituicao: 999999,
    });

    expect(resposta.status).toBe(400);
  });

  it("não deve cadastrar animal com ID de instituição inválido", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      id_instituicao: -1,
    });

    expect(resposta.status).toBe(400);
  });

  it("deve permitir cadastrar animal com campos opcionais nulos", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      raca: null,
      data_nascimento: null,
      detalhes: null,
      foto: null,
    });

    expect(resposta.status).toBe(201);
  });

  it("não deve cadastrar animal com data de nascimento inválida", async () => {
    const resposta = await criarAnimal(tokenAdmin, {
      data_nascimento: "data-invalida",
    });

    expect(resposta.status).toBe(400);
  });

                                                       
                
                                                       

  it("ADMIN deve atualizar animal", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        tipo: "Cachorro Atualizado",
        raca: "Pastor Alemão",
      });

    expect(resposta.status).toBe(200);
    expect(resposta.body.tipo).toBe("Cachorro Atualizado");
    expect(resposta.body.raca).toBe("Pastor Alemão");
  });

  it("INSTITUICAO deve atualizar seu próprio animal", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`)
      .send({
        detalhes: "Animal atualizado pela instituição",
      });

    expect(resposta.status).toBe(200);
    expect(resposta.body.detalhes).toBe(
      "Animal atualizado pela instituição"
    );
  });

  it("não deve permitir que ADOTANTE atualize animal", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdotante}`)
      .send({
        tipo: "Alteração não permitida",
      });

    expect(resposta.status).toBe(403);
  });

  it("INSTITUICAO não deve atualizar animal de outra instituição", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalB}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`)
      .send({
        tipo: "Alteração não permitida",
      });

    expect(resposta.status).toBe(400);
  });

  it("INSTITUICAO não deve transferir animal para outra instituição", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`)
      .send({
        id_instituicao: idInstituicaoB,
      });

    expect(resposta.status).toBe(400);
    expect(resposta.body.erro).toBe(
      "Você não pode alterar a instituição deste animal."
    );
  });

  it("não deve atualizar animal com ID inexistente", async () => {
    const resposta = await request(app)
      .put("/animais/999999")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        tipo: "Cachorro",
      });

    expect(resposta.status).toBe(400);
  });

  it("não deve atualizar animal com ID inválido", async () => {
    const resposta = await request(app)
      .put("/animais/abc")
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        tipo: "Cachorro",
      });

    expect(resposta.status).toBe(400);
  });

  it("não deve atualizar animal com tipo vazio", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        tipo: "",
      });

    expect(resposta.status).toBe(400);
  });

  it("não deve atualizar animal para instituição inexistente", async () => {
    const resposta = await request(app)
      .put(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdmin}`)
      .send({
        id_instituicao: 999999,
      });

    expect(resposta.status).toBe(400);
  });

                                                       
             
                                                       

  it("ADMIN deve excluir animal", async () => {
    const animal = await criarAnimal(tokenAdmin);

    const resposta = await request(app)
      .delete(`/animais/${animal.body.id_animal}`)
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(204);

    const consulta = await prismaTest.animal.findUnique({
      where: {
        id_animal: animal.body.id_animal,
      },
    });

    expect(consulta).toBeNull();
  });

  it("INSTITUICAO deve excluir seu próprio animal", async () => {
    const animal = await criarAnimal(tokenAdmin);

    const resposta = await request(app)
      .delete(`/animais/${animal.body.id_animal}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`);

    expect(resposta.status).toBe(204);
  });

  it("não deve permitir que ADOTANTE exclua animal", async () => {
    const resposta = await request(app)
      .delete(`/animais/${idAnimalA}`)
      .set("Authorization", `Bearer ${tokenAdotante}`);

    expect(resposta.status).toBe(403);
  });

  it("INSTITUICAO não deve excluir animal de outra instituição", async () => {
    const resposta = await request(app)
      .delete(`/animais/${idAnimalB}`)
      .set("Authorization", `Bearer ${tokenInstituicaoA}`);

    expect(resposta.status).toBe(400);
  });

  it("não deve excluir animal com ID inexistente", async () => {
    const resposta = await request(app)
      .delete("/animais/999999")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(400);
  });

  it("não deve excluir animal com ID inválido", async () => {
    const resposta = await request(app)
      .delete("/animais/abc")
      .set("Authorization", `Bearer ${tokenAdmin}`);

    expect(resposta.status).toBe(400);
  });
});
