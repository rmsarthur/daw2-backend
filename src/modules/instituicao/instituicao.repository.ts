import prisma from "../../prisma.js";
import type { InstituicaoInput } from "./instituicao.schema.js";

export class InstituicaoRepository {
  async criar(dados: InstituicaoInput) {
    return prisma.instituicao.create({
      data: dados,
    });
  }

  async listar() {
    return prisma.instituicao.findMany({
      orderBy: {
        razao_social: "asc",
      },
    });
  }

  async buscarPorId(id: number) {
    return prisma.instituicao.findUnique({
      where: {
        id_instituicao: id,
      },
    });
  }

  async buscarPorCnpj(cnpj: string) {
    return prisma.instituicao.findUnique({
      where: { cnpj },
    });
  }

  async atualizar(id: number, dados: Partial<InstituicaoInput>) {
    return prisma.instituicao.update({
      where: {
        id_instituicao: id,
      },
      data: dados,
    });
  }

  async possuiVinculos(id: number) {
    const [quantidadeAnimais, quantidadeUsuarios] = await Promise.all([
      prisma.animal.count({
        where: {
          id_instituicao: id,
        },
      }),

      prisma.usuario.count({
        where: {
          id_instituicao: id,
        },
      }),
    ]);

    return quantidadeAnimais > 0 || quantidadeUsuarios > 0;
  }

  async excluir(id: number) {
    return prisma.instituicao.delete({
      where: {
        id_instituicao: id,
      },
    });
  }
}