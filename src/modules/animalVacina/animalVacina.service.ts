
import prisma from "../../prisma.js";
import {
  AnimalVacinaRepository,
  type AnimalVacinaFiltro,
} from "./animalVacina.repository.js";
import type { AnimalVacinaInput } from "./animalVacina.schema.js";

const repository = new AnimalVacinaRepository();

export class AnimalVacinaService {
  async criar(dados: AnimalVacinaInput, id_instituicao?: number) {
    const animal = await prisma.animal.findUnique({
      where: { id_animal: dados.id_animal },
    });

    if (!animal) {
      throw new Error("Animal não encontrado.");
    }

    if (
      id_instituicao !== undefined &&
      animal.id_instituicao !== id_instituicao
    ) {
      throw new Error(
        "Você não pode cadastrar vacinas para animais de outra instituição."
      );
    }

    const vacina = await prisma.vacina.findUnique({
      where: { id_vacina: dados.id_vacina },
    });

    if (!vacina) {
      throw new Error("Vacina não encontrada.");
    }

    return repository.criar(dados);
  }

  async listar(filtros?: AnimalVacinaFiltro) {
    return repository.listar(filtros);
  }

  async buscarPorId(id: number, filtros?: AnimalVacinaFiltro) {
    const registro = await repository.buscarPorId(id, filtros);

    if (!registro) {
      throw new Error("Registro de vacinação não encontrado.");
    }

    return registro;
  }

  async atualizar(
    id: number,
    dados: Partial<AnimalVacinaInput>,
    filtros?: AnimalVacinaFiltro
  ) {
    await this.buscarPorId(id, filtros);

    if (dados.id_animal !== undefined) {
      const animal = await prisma.animal.findUnique({
        where: { id_animal: dados.id_animal },
      });

      if (!animal) {
        throw new Error("Animal não encontrado.");
      }

      if (
        filtros?.id_instituicao !== undefined &&
        animal.id_instituicao !== filtros.id_instituicao
      ) {
        throw new Error(
          "Você não pode transferir a vacinação para um animal de outra instituição."
        );
      }
    }

    if (dados.id_vacina !== undefined) {
      const vacina = await prisma.vacina.findUnique({
        where: { id_vacina: dados.id_vacina },
      });

      if (!vacina) {
        throw new Error("Vacina não encontrada.");
      }
    }

    return repository.atualizar(id, dados, filtros);
  }

  async excluir(id: number, filtros?: AnimalVacinaFiltro) {
    await this.buscarPorId(id, filtros);

    return repository.excluir(id, filtros);
  }
}
