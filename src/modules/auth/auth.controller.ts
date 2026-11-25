import type { Request, Response } from "express";
import { z } from "zod";
import { AuthService } from "./auth.service.js";

const service = new AuthService();

const nomeSchema = z.string().trim().min(1, "Nome obrigatório.").max(200);

const emailSchema = z
  .string()
  .trim()
  .email("E-mail inválido.")
  .max(254);

const senhaSchema = z
  .string()
  .min(6, "A senha deve ter pelo menos 6 caracteres.")
  .max(72, "A senha deve ter no máximo 72 caracteres.");
                                  
function validarCPF(cpf: string): boolean {
  if (!/^\d{11}$/.test(cpf)) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  const calcularDigito = (base: string, pesoInicial: number) => {
    let soma = 0;

    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (pesoInicial - i);
    }

    const resto = (soma * 10) % 11;

    return resto === 10 ? 0 : resto;
  };

  const primeiroDigito = calcularDigito(
    cpf.substring(0, 9),
    10
  );

  const segundoDigito = calcularDigito(
    cpf.substring(0, 10),
    11
  );

  return (
    primeiroDigito === Number(cpf[9]) &&
    segundoDigito === Number(cpf[10])
  );
}
                            
const registroAdminSchema = z.object({
  nome: nomeSchema,
  email: emailSchema,
  senha: senhaSchema,
}).strict();
                                       
const registroSchema = z.object({
  nome: nomeSchema,
  email: emailSchema,
  senha: senhaSchema,
  id_instituicao: z.number().int().positive(),
}).strict();
                                
const registroAdotanteSchema = z.object({
  nome: nomeSchema,
  email: emailSchema,
  senha: senhaSchema,
  cpf: z
    .string()
    .regex(/^\d{11}$/, "CPF deve conter 11 números.")
    .refine(validarCPF, "CPF inválido."),
  endereco: z.string().trim().min(1).max(255),
  tipo_residencia: z.enum([
    "CASA",
    "APARTAMENTO",
    "CHACARA",
    "OUTRO",
  ]),
  possui_animais: z.boolean(),
  quantidade_animais: z.number().int().min(0),
  tipos_animais: z.string().trim().optional(),
})
  .strict()
  .refine(
    (dados) =>
      dados.possui_animais
        ? dados.quantidade_animais > 0
        : dados.quantidade_animais === 0,
    {
      message:
        "A quantidade deve ser maior que zero quando possui animais e zero quando não possui.",
      path: ["quantidade_animais"],
    }
  );

const loginSchema = z.object({
  email: emailSchema,
  senha: z.string().min(1, "Senha obrigatória.").max(72),
}).strict();

function responderValidacao(
  res: Response,
  erro: z.ZodError
) {
  return res.status(400).json({
    erro: "Dados inválidos.",
    detalhes: erro.issues.map((issue) => ({
      campo: issue.path.join("."),
      mensagem: issue.message,
    })),
  });
}

export class AuthController {
                              
  async registrarAdmin(req: Request, res: Response) {
    const validacao = registroAdminSchema.safeParse(req.body);

    if (!validacao.success) {
      return responderValidacao(res, validacao.error);
    }

    try {
      const admin = await service.registrarAdmin(
        validacao.data.nome,
        validacao.data.email,
        validacao.data.senha
      );

      return res.status(201).json(admin);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao cadastrar administrador.",
      });
    }
  }
                                       
  async registrar(req: Request, res: Response) {
    const validacao = registroSchema.safeParse(req.body);

    if (!validacao.success) {
      return responderValidacao(res, validacao.error);
    }

    try {
      const usuario = await service.registrar(
        validacao.data.nome,
        validacao.data.email,
        validacao.data.senha,
        validacao.data.id_instituicao
      );

      return res.status(201).json(usuario);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao registrar usuário.",
      });
    }
  }
                                 
  async registrarAdotante(req: Request, res: Response) {
    const validacao = registroAdotanteSchema.safeParse(req.body);

    if (!validacao.success) {
      return responderValidacao(res, validacao.error);
    }

    try {
      const adotante = await service.registrarAdotante(
        validacao.data
      );

      return res.status(201).json(adotante);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao cadastrar adotante.",
      });
    }
  }
                             
  async login(req: Request, res: Response) {
    const validacao = loginSchema.safeParse(req.body);

    if (!validacao.success) {
      return responderValidacao(res, validacao.error);
    }

    try {
      const resultado = await service.login(
        validacao.data.email,
        validacao.data.senha
      );

      return res.status(200).json(resultado);
    } catch (error) {
      return res.status(401).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao realizar login.",
      });
    }
  }
}