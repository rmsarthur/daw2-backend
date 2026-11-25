import prisma from "../../prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET: string = process.env.JWT_SECRET ?? "";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET não configurado.");
}

export class AuthService {
                                   
  async registrarAdmin(
    nome: string,
    email: string,
    senha: string
  ) {
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      throw new Error("E-mail já cadastrado.");
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        tipo: "ADMIN",
        id_instituicao: null,
      },
    });

    return {
      id_usuario: usuario.id_usuario,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
    };
  }
                                       
  async registrar(
    nome: string,
    email: string,
    senha: string,
    id_instituicao: number
  ) {
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email },
    });

    if (usuarioExistente) {
      throw new Error("E-mail já cadastrado.");
    }

    const instituicao = await prisma.instituicao.findUnique({
      where: { id_instituicao },
    });

    if (!instituicao) {
      throw new Error("Instituição não encontrada.");
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome,
        email,
        senha: senhaHash,
        tipo: "INSTITUICAO",
        id_instituicao,
      },
    });

    return {
      id_usuario: usuario.id_usuario,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
      id_instituicao: usuario.id_instituicao,
    };
  }
                                 
  async registrarAdotante(dados: {
    nome: string;
    email: string;
    senha: string;
    cpf: string;
    endereco: string;
    tipo_residencia: "CASA" | "APARTAMENTO" | "CHACARA" | "OUTRO";
    possui_animais: boolean;
    quantidade_animais: number;
    tipos_animais?: string;
  }) {
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email: dados.email },
    });

    if (usuarioExistente) {
      throw new Error("E-mail já cadastrado.");
    }

    const adotanteExistente = await prisma.adotante.findUnique({
      where: { cpf: dados.cpf },
    });

    if (adotanteExistente) {
      throw new Error("CPF já cadastrado.");
    }

    if (!dados.possui_animais && dados.quantidade_animais !== 0) {
      throw new Error(
        "A quantidade de animais deve ser zero quando não possui animais."
      );
    }

    if (dados.possui_animais && dados.quantidade_animais < 1) {
      throw new Error(
        "A quantidade de animais deve ser maior que zero."
      );
    }

    const senhaHash = await bcrypt.hash(dados.senha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nome: dados.nome,
        email: dados.email,
        senha: senhaHash,
        tipo: "ADOTANTE",
        adotante: {
          create: {
            cpf: dados.cpf,
            nome: dados.nome,
            endereco: dados.endereco,
            tipo_residencia: dados.tipo_residencia,
            possui_animais: dados.possui_animais,
            quantidade_animais: dados.quantidade_animais,
            tipos_animais: dados.tipos_animais,
          },
        },
      },
      include: {
        adotante: true,
      },
    });

    return {
      id_usuario: usuario.id_usuario,
      id_adotante: usuario.adotante!.id_adotante,
      nome: usuario.nome,
      email: usuario.email,
      tipo: usuario.tipo,
    };
  }                                 
                                           
  async login(email: string, senha: string) {
    const usuario = await prisma.usuario.findUnique({
      where: { email },
      include: {
        adotante: true,
      },
    });

    if (!usuario) {
      throw new Error("E-mail ou senha incorretos.");
    }

    const senhaValida = await bcrypt.compare(
      senha,
      usuario.senha
    );

    if (!senhaValida) {
      throw new Error("E-mail ou senha incorretos.");
    }

    if (usuario.tipo === "ADOTANTE" && !usuario.adotante) {
      throw new Error(
        "Conta de adotante sem cadastro vinculado."
      );
    }

    if (
      usuario.tipo === "INSTITUICAO" &&
      !usuario.id_instituicao
    ) {
      throw new Error(
        "Conta de instituição sem instituição vinculada."
      );
    }

    const payload = {
      id_usuario: usuario.id_usuario,
      tipo: usuario.tipo,
      id_instituicao:
        usuario.tipo === "INSTITUICAO"
          ? usuario.id_instituicao
          : null,
      id_adotante:
        usuario.tipo === "ADOTANTE"
          ? usuario.adotante!.id_adotante
          : null,
    };

    const token = jwt.sign(
      payload,
      JWT_SECRET,
      {
        expiresIn: "1d",
        algorithm: "HS256",
      }
    );

    return {
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        id_adotante: payload.id_adotante,
        nome: usuario.nome,
        email: usuario.email,
        tipo: usuario.tipo,
        id_instituicao: payload.id_instituicao,
      },
    };
  }
}