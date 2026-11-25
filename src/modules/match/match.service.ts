
import prisma from "../../prisma.js";
import * as repository from "./match.repository.js";
import type {
  CriarMatchInput,
  AtualizarStatusMatchInput,
} from "./match.schema.js";

                              
export async function criar(
  dados: CriarMatchInput,
  id_instituicao?: number,
  id_adotante?: number
) {
                                                          
                                                  
  const idAdotanteFinal = id_adotante ?? dados.id_adotante;

  if (!idAdotanteFinal) {
    throw new Error("Adotante não informado.");
  }

  const adotante = await prisma.adotante.findUnique({
    where: { id_adotante: idAdotanteFinal },
  });

  if (!adotante) {
    throw new Error("Adotante não encontrado.");
  }

  const animal = await prisma.animal.findUnique({
    where: { id_animal: dados.id_animal },
  });

  if (!animal) {
    throw new Error("Animal não encontrado.");
  }

                                               
  if (
    id_instituicao !== undefined &&
    animal.id_instituicao !== id_instituicao
  ) {
    throw new Error(
      "Você não pode criar solicitações para animais de outra instituição."
    );
  }

                                                            
  const solicitacaoExistente =
    await repository.buscarSolicitacaoExistente(
      idAdotanteFinal,
      dados.id_animal
    );

  if (solicitacaoExistente) {
    throw new Error(
      "Você já possui uma solicitação ativa para este animal."
    );
  }

                                         
  const aprovado = await repository.buscarAprovadoPorAnimal(
    dados.id_animal
  );

  if (aprovado) {
    throw new Error("Este animal já possui uma adoção aprovada.");
  }

  return repository.criar({
    ...dados,
    id_adotante: idAdotanteFinal,
  });
}

                      
export function listar(
  id_instituicao?: number,
  id_adotante?: number
) {
  return repository.listar(id_instituicao, id_adotante);
}

                                             
export async function listarAnimaisAprovados(): Promise<number[]> {
  return repository.listarAnimaisAprovados();
}

                            
export async function buscarPorId(
  id: number,
  id_instituicao?: number,
  id_adotante?: number
) {
  const match = await repository.buscarPorId(
    id,
    id_instituicao,
    id_adotante
  );

  if (!match) {
    throw new Error("Match não encontrado.");
  }

  return match;
}

                                  
export async function atualizarStatus(
  id: number,
  dados: AtualizarStatusMatchInput,
  id_instituicao?: number
) {
  const match = await buscarPorId(id, id_instituicao);

  if (dados.status === "APROVADO") {
    const aprovado = await repository.buscarAprovadoPorAnimal(
      match.id_animal
    );

    if (aprovado && aprovado.id_match !== id) {
      throw new Error("Este animal já possui uma adoção aprovada.");
    }
  }

  return repository.atualizarStatus(id, dados.status);
}
