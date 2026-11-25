import prisma from "../../prisma.js";
import type { AdotanteInput } from "./adotante.schema.js";

export class AdotanteRepository {
  async criar(dados: AdotanteInput) {
    return prisma.adotante.create({
      data: dados,
    });
  }

  async listar() {
  return prisma.adotante.findMany({
    select: {
      id_adotante: true,
      cpf: true,
      nome: true,
      endereco: true,
      tipo_residencia: true,
      possui_animais: true,
      quantidade_animais: true,
      tipos_animais: true,
      id_usuario: true,
    },
    orderBy: {
      id_adotante: "asc",
    },
  });
}

  async buscarPorId(id: number) {
    return prisma.adotante.findUnique({
      where: { id_adotante: id },
    });
  }

  async buscarPorCpf(cpf: string) {
    return prisma.adotante.findUnique({
      where: { cpf },
    });
  }

  async atualizar(id: number, dados: Partial<AdotanteInput>) {
    return prisma.adotante.update({
      where: { id_adotante: id },
      data: dados,
    });
  }

  async excluir(id: number) {
    return prisma.adotante.delete({
      where: { id_adotante: id },
    });
  }
}