
import prisma from "../../prisma.js";
import { AnimalRepository } from "./animal.repository.js";
import type { AnimalInput } from "./animal.schema.js";

const repository = new AnimalRepository();

export class AnimalService {
  async criar(dados: AnimalInput, id_instituicao?: number) {
                                         
                                                   
    const idInstituicao = id_instituicao ?? dados.id_instituicao;

    const instituicao = await prisma.instituicao.findUnique({
      where: {
        id_instituicao: idInstituicao,
      },
    });

    if (!instituicao) {
      throw new Error("Instituição não encontrada.");
    }

    return repository.criar({
      ...dados,
      id_instituicao: idInstituicao,
    });
  }

  async listar(id_instituicao?: number) {
    return repository.listar(id_instituicao);
  }

  async buscarPorId(id: number, id_instituicao?: number) {
    const animal = await repository.buscarPorId(id, id_instituicao);

    if (!animal) {
      throw new Error("Animal não encontrado.");
    }

    return animal;
  }

  async atualizar(
    id: number,
    dados: Partial<AnimalInput>,
    id_instituicao?: number
  ) {
    await this.buscarPorId(id, id_instituicao);

                                                                        
    if (
      id_instituicao !== undefined &&
      dados.id_instituicao !== undefined &&
      dados.id_instituicao !== id_instituicao
    ) {
      throw new Error("Você não pode alterar a instituição deste animal.");
    }

    if (dados.id_instituicao !== undefined) {
      const instituicao = await prisma.instituicao.findUnique({
        where: {
          id_instituicao: dados.id_instituicao,
        },
      });

      if (!instituicao) {
        throw new Error("Instituição não encontrada.");
      }
    }

    return repository.atualizar(id, dados, id_instituicao);
  }

  async excluir(id: number, id_instituicao?: number) {
    await this.buscarPorId(id, id_instituicao);

    return repository.excluir(id, id_instituicao);
  }
}