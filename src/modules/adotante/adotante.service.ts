import { AdotanteRepository } from "./adotante.repository.js";
import type { AdotanteInput } from "./adotante.schema.js";
import { adotanteSchema } from "./adotante.schema.js";

const repository = new AdotanteRepository();

export class AdotanteService {
  async criar(dados: AdotanteInput) {
    const existente = await repository.buscarPorCpf(dados.cpf);

    if (existente) {
      throw new Error("Já existe um adotante com esse CPF.");
    }

    return repository.criar(dados);
  }

  async listar() {
    return repository.listar();
  }

  async buscarPorId(id: number) {
    const adotante = await repository.buscarPorId(id);

    if (!adotante) {
      throw new Error("Adotante não encontrado.");
    }

    return adotante;
  }

  async atualizar(
    id: number,
    dados: Partial<AdotanteInput>
  ) {
    const adotante = await this.buscarPorId(id);

                                                      
    if (dados.cpf !== undefined) {
      const existente = await repository.buscarPorCpf(dados.cpf);

      if (
        existente &&
        existente.id_adotante !== id
      ) {
        throw new Error(
          "Esse CPF já pertence a outro adotante."
        );
      }
    }

                                                    
    const dadosCompletos = {
      cpf: dados.cpf ?? adotante.cpf,
      nome: dados.nome ?? adotante.nome,
      endereco: dados.endereco ?? adotante.endereco,
      tipo_residencia:
        dados.tipo_residencia ?? adotante.tipo_residencia,
      possui_animais:
        dados.possui_animais ?? adotante.possui_animais,
      quantidade_animais:
        dados.quantidade_animais ?? adotante.quantidade_animais,
      tipos_animais:
        dados.tipos_animais === undefined
          ? adotante.tipos_animais
          : dados.tipos_animais,
    };

                                                     
    const validacao = adotanteSchema.safeParse(dadosCompletos);

    if (!validacao.success) {
      const mensagens = validacao.error.issues
        .map((issue) => issue.message)
        .join(" ");

      throw new Error(mensagens);
    }

    return repository.atualizar(id, validacao.data);
  }

  async excluir(id: number) {
    await this.buscarPorId(id);

    return repository.excluir(id);
  }
}