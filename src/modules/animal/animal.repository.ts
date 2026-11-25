import prisma from "../../prisma.js";
import type { AnimalInput } from "./animal.schema.js";

export class AnimalRepository {
  async criar(dados: AnimalInput) {
    return prisma.animal.create({
      data: dados,
    });
  }

  async listar(id_instituicao?: number) {
    return prisma.animal.findMany({
      where:
        id_instituicao !== undefined
          ? { id_instituicao }
          : undefined,
      include: {
        instituicao: {
          select: {
            id_instituicao: true,
            razao_social: true,
            endereco: true,
            foto: true,
          },
        },
      },
      orderBy: {
        id_animal: "asc",
      },
    });
  }

  async buscarPorId(id: number, id_instituicao?: number) {
    return prisma.animal.findFirst({
      where: {
        id_animal: id,
        ...(id_instituicao !== undefined && { id_instituicao }),
      },
      include: {
        instituicao: {
          select: {
            id_instituicao: true,
            razao_social: true,
            endereco: true,
            foto: true,
          },
        },
      },
    });
  }

  async atualizar(
    id: number,
    dados: Partial<AnimalInput>,
    id_instituicao?: number
  ) {
    const animal = await this.buscarPorId(id, id_instituicao);

    if (!animal) {
      throw new Error("Animal não encontrado.");
    }

    return prisma.animal.update({
      where: { id_animal: id },
      data: dados,
    });
  }

  async excluir(id: number, id_instituicao?: number) {
    const animal = await this.buscarPorId(id, id_instituicao);

    if (!animal) {
      throw new Error("Animal não encontrado.");
    }

    return prisma.animal.delete({
      where: { id_animal: id },
    });
  }
}