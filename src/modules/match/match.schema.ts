import { z } from "zod";

                                                  
export const criarMatchSchema = z.object({
  id_adotante: z.number().int().positive().optional(),
  id_animal: z.number().int().positive(),
});

                                       
export const atualizarStatusMatchSchema = z.object({
  status: z.enum([
    "PENDENTE",
    "EM_ANDAMENTO",
    "APROVADO",
    "CANCELADO",
  ]),
});

export type CriarMatchInput = z.infer<typeof criarMatchSchema>;

export type AtualizarStatusMatchInput = z.infer<
  typeof atualizarStatusMatchSchema
>;