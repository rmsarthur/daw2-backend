import type { Request, Response } from "express";
import { AdotanteService } from "./adotante.service.js";
import {
  adotanteSchema,
  atualizarAdotanteSchema,
} from "./adotante.schema.js";

const service = new AdotanteService();

export class AdotanteController {
  async criar(req: Request, res: Response) {
    const validacao = adotanteSchema.safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json(validacao.error.flatten());
    }

    try {
      const adotante = await service.criar(validacao.data);
      return res.status(201).json(adotante);
    } catch (error) {
      return res.status(400).json({
        erro: error instanceof Error ? error.message : "Erro ao cadastrar adotante.",
      });
    }
  }

  async listar(req: Request, res: Response) {
    const adotantes = await service.listar();
    return res.json(adotantes);
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const adotante = await service.buscarPorId(id);
      return res.json(adotante);
    } catch {
      return res.status(404).json({
        erro: "Adotante não encontrado.",
      });
    }
  }

  async atualizar(req: Request, res: Response) {
    const validacao = atualizarAdotanteSchema.safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json(validacao.error.flatten());
    }

    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const adotante = await service.atualizar(id, validacao.data);
      return res.json(adotante);
    } catch (error) {
      return res.status(400).json({
        erro: error instanceof Error ? error.message : "Erro ao atualizar adotante.",
      });
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      await service.excluir(id);
      return res.status(204).send();
    } catch {
      return res.status(400).json({
        erro: "Erro ao excluir adotante.",
      });
    }
  }
}