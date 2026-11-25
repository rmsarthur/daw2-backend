
import prisma from "../../prisma.js";
import type { AnimalVacinaInput } from "./animalVacina.schema.js";

export type AnimalVacinaFiltro = {
  id_instituicao?: number;
  id_adotante?: number;
};

export class AnimalVacinaRepository {
  private construirFiltroAnimal(filtros: AnimalVacinaFiltro) {
    return {
      ...(filtros.id_instituicao !== undefined && {
        id_instituicao: filtros.id_instituicao,
      }),
      ...(filtros.id_adotante !== undefined && {
        matches: {
          some: {
            id_adotante: filtros.id_adotante,
            status: "APROVADO" as const,
          },
        },
      }),
    };
  }

  async criar(dados: AnimalVacinaInput) {
    return prisma.animalVacina.create({
      data: dados,
      include: {
        animal: true,
        vacina: true,
      },
    });
  }

  async listar(filtros?: AnimalVacinaFiltro) {
    return prisma.animalVacina.findMany({
      where: filtros
        ? {
            animal: this.construirFiltroAnimal(filtros),
          }
        : undefined,
      include: {
        animal: true,
        vacina: true,
      },
      orderBy: {
        data_aplicacao: "desc",
      },
    });
  }

  async buscarPorId(id: number, filtros?: AnimalVacinaFiltro) {
    return prisma.animalVacina.findFirst({
      where: {
        id_animal_vacina: id,
        ...(filtros && {
          animal: this.construirFiltroAnimal(filtros),
        }),
      },
      include: {
        animal: true,
        vacina: true,
      },
    });
  }

  async atualizar(
    id: number,
    dados: Partial<AnimalVacinaInput>,
    filtros?: AnimalVacinaFiltro
  ) {
    const aplicacao = await this.buscarPorId(id, filtros);

    if (!aplicacao) {
      throw new Error("Aplicação de vacina não encontrada.");
    }

    return prisma.animalVacina.update({
      where: {
        id_animal_vacina: id,
      },
      data: dados,
    });
  }

  async excluir(id: number, filtros?: AnimalVacinaFiltro) {
    const aplicacao = await this.buscarPorId(id, filtros);

    if (!aplicacao) {
      throw new Error("Aplicação de vacina não encontrada.");
    }

    return prisma.animalVacina.delete({
      where: {
        id_animal_vacina: id,
      },
    });
  }
}
