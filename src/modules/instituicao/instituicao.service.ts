import { InstituicaoRepository } from "./instituicao.repository.js";
import type { InstituicaoInput } from "./instituicao.schema.js";

const repository = new InstituicaoRepository();

export class InstituicaoService {
  async criar(dados: InstituicaoInput) {
    const existente = await repository.buscarPorCnpj(dados.cnpj);

    if (existente) {
      throw new Error("Já existe uma instituição com esse CNPJ.");
    }

    return repository.criar(dados);
  }

  async listar() {
    return repository.listar();
  }

  async buscarPorId(id: number) {
    const instituicao = await repository.buscarPorId(id);

    if (!instituicao) {
      throw new Error("Instituição não encontrada.");
    }

    return instituicao;
  }

  async atualizar(id: number, dados: Partial<InstituicaoInput>) {
    await this.buscarPorId(id);

    if (dados.cnpj !== undefined) {
      const existente = await repository.buscarPorCnpj(dados.cnpj);

      if (existente && existente.id_instituicao !== id) {
        throw new Error(
          "Esse CNPJ já pertence a outra instituição."
        );
      }
    }

    return repository.atualizar(id, dados);
  }

  async excluir(id: number) {
    await this.buscarPorId(id);

    const possuiVinculos = await repository.possuiVinculos(id);

    if (possuiVinculos) {
      throw new Error(
        "Não é possível excluir uma instituição que possui animais ou usuários vinculados."
      );
    }

    return repository.excluir(id);
  }
}