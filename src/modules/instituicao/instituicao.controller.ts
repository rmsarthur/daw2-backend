import type { Request, Response } from "express";
import { InstituicaoService } from "./instituicao.service.js";
import { instituicaoSchema } from "./instituicao.schema.js";

const service = new InstituicaoService();

export class InstituicaoController {
  async criar(req: Request, res: Response) {
    const validacao = instituicaoSchema.safeParse(req.body);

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
      const instituicao = await service.criar(validacao.data);

      return res.status(201).json(instituicao);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao criar instituição.",
      });
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const instituicoes = await service.listar();

      return res.json(instituicoes);
    } catch {
      return res.status(500).json({
        erro: "Erro ao listar instituições.",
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
      const instituicao = await service.buscarPorId(id);

      return res.json(instituicao);
    } catch (error) {
      return res.status(404).json({
        erro:
          error instanceof Error
            ? error.message
            : "Instituição não encontrada.",
      });
    }
  }

  async atualizar(req: Request, res: Response) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        erro: "ID inválido.",
      });
    }

    const validacao = instituicaoSchema.partial().safeParse(req.body);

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
      const instituicao = await service.atualizar(id, validacao.data);

      return res.json(instituicao);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao atualizar instituição.",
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
            : "Erro ao excluir instituição.",
      });
    }
  }
}