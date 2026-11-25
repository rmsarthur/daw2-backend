
import prisma from "../../prisma.js";

              
export function criar(dados: {
  id_adotante: number;
  id_animal: number;
}) {
  return prisma.match.create({
    data: {
      id_adotante: dados.id_adotante,
      id_animal: dados.id_animal,
    },
    include: {
      adotante: true,
      animal: true,
    },
  });
}

                                                                     
export function buscarSolicitacaoExistente(
  id_adotante: number,
  id_animal: number
) {
  return prisma.match.findFirst({
    where: {
      id_adotante,
      id_animal,
      status: {
        in: ["PENDENTE", "EM_ANDAMENTO", "APROVADO"],
      },
    },
  });
}

                                             
export async function listarAnimaisAprovados(): Promise<number[]> {
  const matches = await prisma.match.findMany({
    where: {
      status: "APROVADO",
    },
    select: {
      id_animal: true,
    },
    distinct: ["id_animal"],
  });

  return matches.map((match) => match.id_animal);
}

                                                       
export function listar(
  id_instituicao?: number,
  id_adotante?: number
) {
  return prisma.match.findMany({
    where: {
      ...(id_adotante !== undefined && {
        id_adotante,
      }),

      ...(id_instituicao !== undefined && {
        animal: {
          id_instituicao,
        },
      }),
    },
    include: {
      adotante: true,
      animal: true,
    },
    orderBy: {
      data_pedido: "desc",
    },
  });
}

                                            
export function buscarPorId(
  id: number,
  id_instituicao?: number,
  id_adotante?: number
) {
  return prisma.match.findFirst({
    where: {
      id_match: id,

      ...(id_adotante !== undefined && {
        id_adotante,
      }),

      ...(id_instituicao !== undefined && {
        animal: {
          id_instituicao,
        },
      }),
    },
    include: {
      adotante: true,
      animal: true,
    },
  });
}

                                                    
export function buscarAprovadoPorAnimal(id_animal: number) {
  return prisma.match.findFirst({
    where: {
      id_animal,
      status: "APROVADO",
    },
  });
}

                            
export function atualizarStatus(
  id: number,
  status: "PENDENTE" | "EM_ANDAMENTO" | "APROVADO" | "CANCELADO"
) {
  return prisma.match.update({
    where: {
      id_match: id,
    },
    data: {
      status,
    },
    include: {
      adotante: true,
      animal: true,
    },
  });
}
