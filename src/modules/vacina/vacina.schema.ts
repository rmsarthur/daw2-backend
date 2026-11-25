import { z } from "zod";

export const vacinaSchema = z.object({
  nome: z.string().trim().min(1, "O nome da vacina é obrigatório.").max(150),
}).strict();

export type VacinaInput = z.infer<typeof vacinaSchema>;