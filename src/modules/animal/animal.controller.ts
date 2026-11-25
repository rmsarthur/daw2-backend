import type { Request, Response } from "express";
import { AnimalService } from "./animal.service.js";
import { animalSchema } from "./animal.schema.js";

const service = new AnimalService();

export class AnimalController {
  async criar(req: Request, res: Response) {
    const validacao = animalSchema.safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json(validacao.error.flatten());
    }

    try {
      const id_instituicao =
        req.usuario?.tipo === "INSTITUICAO"
          ? req.usuario.id_instituicao ?? undefined
          : undefined;

      if (req.usuario?.tipo === "INSTITUICAO" && !id_instituicao) {
        return res.status(403).json({
          erro: "Usuário não vinculado a uma instituição.",
        });
      }

      const animal = await service.criar(
        validacao.data,
        id_instituicao
      );

      return res.status(201).json(animal);
    } catch (error) {
      return res.status(400).json({
        erro: error instanceof Error
          ? error.message
          : "Erro ao cadastrar animal.",
      });
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const id_instituicao =
        req.usuario?.tipo === "INSTITUICAO"
          ? req.usuario.id_instituicao ?? undefined
          : undefined;

      if (req.usuario?.tipo === "INSTITUICAO" && !id_instituicao) {
        return res.status(403).json({
          erro: "Usuário não vinculado a uma instituição.",
        });
      }

      const animais = await service.listar(id_instituicao);

      return res.json(animais);
    } catch {
      return res.status(500).json({
        erro: "Erro ao listar animais.",
      });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const id_instituicao =
        req.usuario?.tipo === "INSTITUICAO"
          ? req.usuario.id_instituicao ?? undefined
          : undefined;

      if (req.usuario?.tipo === "INSTITUICAO" && !id_instituicao) {
        return res.status(403).json({
          erro: "Usuário não vinculado a uma instituição.",
        });
      }

      const animal = await service.buscarPorId(id, id_instituicao);

      return res.json(animal);
    } catch (error) {
      return res.status(404).json({
        erro: error instanceof Error
          ? error.message
          : "Erro ao buscar animal.",
      });
    }
  }

  async atualizar(req: Request, res: Response) {
    const validacao = animalSchema.partial().safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json(validacao.error.flatten());
    }

    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const id_instituicao =
        req.usuario?.tipo === "INSTITUICAO"
          ? req.usuario.id_instituicao ?? undefined
          : undefined;

      if (req.usuario?.tipo === "INSTITUICAO" && !id_instituicao) {
        return res.status(403).json({
          erro: "Usuário não vinculado a uma instituição.",
        });
      }

      const animal = await service.atualizar(
        id,
        validacao.data,
        id_instituicao
      );

      return res.json(animal);
    } catch (error) {
      return res.status(400).json({
        erro: error instanceof Error
          ? error.message
          : "Erro ao atualizar animal.",
      });
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const id_instituicao =
        req.usuario?.tipo === "INSTITUICAO"
          ? req.usuario.id_instituicao ?? undefined
          : undefined;

      if (req.usuario?.tipo === "INSTITUICAO" && !id_instituicao) {
        return res.status(403).json({
          erro: "Usuário não vinculado a uma instituição.",
        });
      }

      await service.excluir(id, id_instituicao);

      return res.status(204).send();
    } catch (error) {
      return res.status(400).json({
        erro: error instanceof Error
          ? error.message
          : "Erro ao excluir animal.",
      });
    }
  }
}