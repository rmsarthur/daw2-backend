
import type { Request, Response } from "express";
import * as service from "./match.service.js";
import {
  criarMatchSchema,
  atualizarStatusMatchSchema,
} from "./match.schema.js";

                              
export async function criar(req: Request, res: Response) {
  const validacao = criarMatchSchema.safeParse(req.body);

  if (!validacao.success) {
    return res.status(400).json({
      erro: "Dados inválidos.",
      detalhes: validacao.error.issues.map((issue) => ({
        campo: issue.path.join("."),
        mensagem: issue.message,
      })),
    });
  }

  try {
    const usuario = req.usuario;

    if (!usuario) {
      return res.status(401).json({
        erro: "Usuário não autenticado.",
      });
    }

    const id_instituicao =
      usuario.tipo === "INSTITUICAO"
        ? usuario.id_instituicao ?? undefined
        : undefined;

    const id_adotante =
      usuario.tipo === "ADOTANTE"
        ? usuario.id_adotante ?? undefined
        : undefined;

    if (usuario.tipo === "INSTITUICAO" && !id_instituicao) {
      return res.status(403).json({
        erro: "Usuário não vinculado a uma instituição.",
      });
    }

    if (usuario.tipo === "ADOTANTE" && !id_adotante) {
      return res.status(403).json({
        erro: "Usuário não vinculado a um adotante.",
      });
    }

    const dados =
      usuario.tipo === "ADOTANTE"
        ? { id_animal: validacao.data.id_animal }
        : validacao.data;

    const match = await service.criar(
      dados,
      id_instituicao,
      id_adotante
    );

    return res.status(201).json(match);
  } catch (error) {
    return res.status(400).json({
      erro:
        error instanceof Error
          ? error.message
          : "Erro ao criar solicitação.",
    });
  }
}

                      
export async function listar(req: Request, res: Response) {
  try {
    const usuario = req.usuario;

    if (!usuario) {
      return res.status(401).json({
        erro: "Usuário não autenticado.",
      });
    }

    const id_instituicao =
      usuario.tipo === "INSTITUICAO"
        ? usuario.id_instituicao ?? undefined
        : undefined;

    const id_adotante =
      usuario.tipo === "ADOTANTE"
        ? usuario.id_adotante ?? undefined
        : undefined;

    if (usuario.tipo === "INSTITUICAO" && !id_instituicao) {
      return res.status(403).json({
        erro: "Usuário não vinculado a uma instituição.",
      });
    }

    if (usuario.tipo === "ADOTANTE" && !id_adotante) {
      return res.status(403).json({
        erro: "Usuário não vinculado a um adotante.",
      });
    }

    return res.json(
      await service.listar(id_instituicao, id_adotante)
    );
  } catch {
    return res.status(500).json({
      erro: "Erro ao listar solicitações.",
    });
  }
}

                                             
export async function listarAnimaisAprovados(
  _req: Request,
  res: Response
) {
  try {
    const ids = await service.listarAnimaisAprovados();

    return res.json(ids);
  } catch {
    return res.status(500).json({
      erro: "Erro ao listar animais com adoção aprovada.",
    });
  }
}

                            
export async function buscarPorId(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    const usuario = req.usuario;

    if (!usuario) {
      return res.status(401).json({
        erro: "Usuário não autenticado.",
      });
    }

    const id_instituicao =
      usuario.tipo === "INSTITUICAO"
        ? usuario.id_instituicao ?? undefined
        : undefined;

    const id_adotante =
      usuario.tipo === "ADOTANTE"
        ? usuario.id_adotante ?? undefined
        : undefined;

    if (usuario.tipo === "INSTITUICAO" && !id_instituicao) {
      return res.status(403).json({
        erro: "Usuário não vinculado a uma instituição.",
      });
    }

    if (usuario.tipo === "ADOTANTE" && !id_adotante) {
      return res.status(403).json({
        erro: "Usuário não vinculado a um adotante.",
      });
    }

    const match = await service.buscarPorId(
      id,
      id_instituicao,
      id_adotante
    );

    return res.json(match);
  } catch (error) {
    return res.status(404).json({
      erro:
        error instanceof Error
          ? error.message
          : "Solicitação não encontrada.",
    });
  }
}

                   
export async function atualizarStatus(req: Request, res: Response) {
  const validacao = atualizarStatusMatchSchema.safeParse(req.body);

  if (!validacao.success) {
    return res.status(400).json({
      erro: "Status inválido.",
      detalhes: validacao.error.issues.map((issue) => ({
        campo: issue.path.join("."),
        mensagem: issue.message,
      })),
    });
  }

  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    const usuario = req.usuario;

    if (!usuario) {
      return res.status(401).json({
        erro: "Usuário não autenticado.",
      });
    }

    const id_instituicao =
      usuario.tipo === "INSTITUICAO"
        ? usuario.id_instituicao ?? undefined
        : undefined;

    if (usuario.tipo === "INSTITUICAO" && !id_instituicao) {
      return res.status(403).json({
        erro: "Usuário não vinculado a uma instituição.",
      });
    }

    const match = await service.atualizarStatus(
      id,
      validacao.data,
      id_instituicao
    );

    return res.json(match);
  } catch (error) {
    return res.status(400).json({
      erro:
        error instanceof Error
          ? error.message
          : "Erro ao atualizar solicitação.",
    });
  }
}
