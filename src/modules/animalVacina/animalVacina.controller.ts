
import type { Request, Response } from "express";
import { AnimalVacinaService } from "./animalVacina.service.js";
import type { AnimalVacinaFiltro } from "./animalVacina.repository.js";
import { animalVacinaSchema } from "./animalVacina.schema.js";

const service = new AnimalVacinaService();

export class AnimalVacinaController {
  private obterFiltroAcesso(
    req: Request
  ): AnimalVacinaFiltro | null | undefined {
    const usuario = req.usuario;

    if (!usuario) {
      return null;
    }

    if (usuario.tipo === "INSTITUICAO") {
      if (!usuario.id_instituicao) {
        return null;
      }

      return {
        id_instituicao: usuario.id_instituicao,
      };
    }

    if (usuario.tipo === "ADOTANTE") {
      if (!usuario.id_adotante) {
        return null;
      }

      return {
        id_adotante: usuario.id_adotante,
      };
    }

                                              
    return undefined;
  }

  async criar(req: Request, res: Response) {
    const validacao = animalVacinaSchema.safeParse(req.body);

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

      const registro = await service.criar(
        validacao.data,
        id_instituicao
      );

      return res.status(201).json(registro);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao registrar vacinação.",
      });
    }
  }

  async listar(req: Request, res: Response) {
    try {
      const filtros = this.obterFiltroAcesso(req);

      if (filtros === null) {
        return res.status(403).json({
          erro: "Usuário sem vínculo válido para consultar vacinações.",
        });
      }

      const registros = await service.listar(filtros);

      return res.json(registros);
    } catch {
      return res.status(500).json({
        erro: "Erro ao listar registros de vacinação.",
      });
    }
  }

  async buscarPorId(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const filtros = this.obterFiltroAcesso(req);

      if (filtros === null) {
        return res.status(403).json({
          erro: "Usuário sem vínculo válido para consultar vacinações.",
        });
      }

      const registro = await service.buscarPorId(id, filtros);

      return res.json(registro);
    } catch {
      return res.status(404).json({
        erro: "Registro de vacinação não encontrado.",
      });
    }
  }

  async atualizar(req: Request, res: Response) {
    const validacao = animalVacinaSchema.partial().safeParse(req.body);

    if (!validacao.success) {
      return res.status(400).json(validacao.error.flatten());
    }

    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const filtros = this.obterFiltroAcesso(req);

      if (filtros === null) {
        return res.status(403).json({
          erro: "Usuário sem vínculo válido.",
        });
      }

      const registro = await service.atualizar(
        id,
        validacao.data,
        filtros
      );

      return res.json(registro);
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao atualizar vacinação.",
      });
    }
  }

  async excluir(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const filtros = this.obterFiltroAcesso(req);

      if (filtros === null) {
        return res.status(403).json({
          erro: "Usuário sem vínculo válido.",
        });
      }

      await service.excluir(id, filtros);

      return res.status(204).send();
    } catch (error) {
      return res.status(400).json({
        erro:
          error instanceof Error
            ? error.message
            : "Erro ao excluir registro de vacinação.",
      });
    }
  }
}
