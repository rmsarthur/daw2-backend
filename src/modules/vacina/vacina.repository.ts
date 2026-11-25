import prisma from "../../prisma.js";
import type { VacinaInput } from "./vacina.schema.js";

export class VacinaRepository {
  async criar(dados: VacinaInput) {
    return prisma.vacina.create({
      data: dados,
    });
  }

  async listar() {
    return prisma.vacina.findMany({
      orderBy: {
        nome: "asc",
      },
    });
  }

  async buscarPorId(id: number) {
    return prisma.vacina.findUnique({
      where: {
        id_vacina: id,
      },
    });
  }

  async buscarPorNome(nome: string) {
    return prisma.vacina.findFirst({
      where: {
        nome: {
          equals: nome,
          mode: "insensitive",
        },
      },
    });
  }

  async possuiAplicacoes(id: number) {
    const quantidade = await prisma.animalVacina.count({
      where: {
        id_vacina: id,
      },
    });

    return quantidade > 0;
  }

  async atualizar(id: number, dados: Partial<VacinaInput>) {
    return prisma.vacina.update({
      where: {
        id_vacina: id,
      },
      data: dados,
    });
  }

  async excluir(id: number) {
    return prisma.vacina.delete({
      where: {
        id_vacina: id,
      },
    });
  }
}