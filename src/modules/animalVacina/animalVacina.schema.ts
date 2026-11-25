import { z } from "zod";

export const animalVacinaSchema = z.object({
  id_animal: z.number().int().positive(),
  id_vacina: z.number().int().positive(),
  data_aplicacao: z.coerce.date(),
});

export type AnimalVacinaInput = z.infer<typeof animalVacinaSchema>;