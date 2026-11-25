import type { Request, Response } from "express";
import { VacinaService } from "./vacina.service.js";
import { vacinaSchema } from "./vacina.schema.js";

const service = new VacinaService();

export class VacinaController {
  async criar(req: Request, res: Response) {
    const validacao = vacinaSchema.safeParse(req.body);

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
      const vacina = await service.criar(validacao.data);

      return res.status(201).json(vacina);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao cadastrar vacina.",
      });
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const vacinas = await service.listar();

      return res.json(vacinas);
    } catch {
      return res.status(500).json({
        erro: "Erro ao listar vacinas.",
      });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    try {
      const vacina = await service.buscarPorId(id);

      return res.json(vacina);
    } catch (error) {
      return res.status(404).json({
        erro:
          error instanceof Error
            ? error.message
            : "Vacina não encontrada.",
      });
    }
  }

  async atualizar(req: Request, res: Response) {
    const validacao = vacinaSchema.partial().safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json({
        erro: "Dados inválidos.",
        detalhes: validacao.error.issues.map((issue) => ({
          campo: issue.path.join("."),
          mensagem: issue.message,
        })),
      });
    }

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    try {
      const vacina = await service.atualizar(id, validacao.data);

      return res.json(vacina);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao atualizar vacina.",
      });
    }
  }

  async excluir(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    try {
      await service.excluir(id);

      return res.status(204).send();
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Não foi possível excluir a vacina.",
      });
    }
  }
}