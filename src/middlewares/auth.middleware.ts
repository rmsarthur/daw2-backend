import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";

const JWT_SECRET: string = process.env.JWT_SECRET ?? "";

if (JWT_SECRET.length === 0) {
  throw new Error("JWT_SECRET não configurado.");
}

const tokenSchema = z
  .object({
    id_usuario: z.number().int().positive(),
    tipo: z.enum(["ADMIN", "INSTITUICAO", "ADOTANTE"]),
    id_instituicao: z.number().int().positive().nullable(),
    id_adotante: z.number().int().positive().nullable(),
  })
  .superRefine((dados, contexto) => {
    if (dados.tipo === "ADMIN") {
      if (
        dados.id_instituicao !== null ||
        dados.id_adotante !== null
      ) {
        contexto.addIssue({
          code: "custom",
          message:
            "Administrador não deve possuir vínculo com instituição ou adotante.",
        });
      }
    }

    if (dados.tipo === "INSTITUICAO") {
      if (dados.id_adotante !== null) {
        contexto.addIssue({
          code: "custom",
          message:
            "Usuário de instituição não deve possuir vínculo com adotante.",
        });
      }
    }

    if (dados.tipo === "ADOTANTE") {
      if (dados.id_instituicao !== null) {
        contexto.addIssue({
          code: "custom",
          message:
            "Usuário adotante não deve possuir vínculo com instituição.",
        });
      }
    }
  });

type TokenPayload = z.infer<typeof tokenSchema>;

declare global {
  namespace Express {
    interface Request {
      usuario?: TokenPayload;
    }
  }
}
                   
export function autenticar(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      erro: "Token não informado.",
    });
  }

  const token = authorization.substring(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ["HS256"],
    });

    const validacao = tokenSchema.safeParse(decoded);

    if (!validacao.success) {
      return res.status(401).json({
        erro: "Conteúdo do token inválido.",
      });
    }

    req.usuario = validacao.data;

    return next();
  } catch {
    return res.status(401).json({
      erro: "Token inválido ou expirado.",
    });
  }
}
                         
export function autorizar(
  ...tiposPermitidos: ("ADMIN" | "INSTITUICAO" | "ADOTANTE")[]
) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.usuario) {
      return res.status(401).json({
        erro: "Usuário não autenticado.",
      });
    }

    if (!tiposPermitidos.includes(req.usuario.tipo)) {
      return res.status(403).json({
        erro: "Você não possui permissão para acessar este recurso.",
      });
    }

    return next();
  };
}