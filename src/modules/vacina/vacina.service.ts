import { VacinaRepository } from "./vacina.repository.js";
import type { VacinaInput } from "./vacina.schema.js";

const repository = new VacinaRepository();

export class VacinaService {
  async criar(dados: VacinaInput) {
    const existente = await repository.buscarPorNome(dados.nome);

    if (existente) {
      throw new Error("Já existe uma vacina cadastrada com esse nome.");
    }

    return repository.criar(dados);
  }

  async listar() {
    return repository.listar();
  }

  async buscarPorId(id: number) {
    const vacina = await repository.buscarPorId(id);

    if (!vacina) {
      throw new Error("Vacina não encontrada.");
    }

    return vacina;
  }

  async atualizar(id: number, dados: Partial<VacinaInput>) {
    await this.buscarPorId(id);

    if (dados.nome !== undefined) {
      const existente = await repository.buscarPorNome(dados.nome);

      if (existente && existente.id_vacina !== id) {
        throw new Error("Já existe outra vacina cadastrada com esse nome.");
      }
    }

    return repository.atualizar(id, dados);
  }

  async excluir(id: number) {
    await this.buscarPorId(id);

    const possuiAplicacoes = await repository.possuiAplicacoes(id);

    if (possuiAplicacoes) {
      throw new Error(
        "Não é possível excluir uma vacina que possui aplicações registradas."
      );
    }

    return repository.excluir(id);
  }
}