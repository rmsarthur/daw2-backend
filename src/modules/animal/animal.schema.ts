import { z } from "zod";

export const animalSchema = z.object({
  raca: z.string().max(100).optional().nullable(),
  tipo: z.string().min(1).max(50),
  data_nascimento: z.coerce.date().optional().nullable(),
  detalhes: z.string().optional().nullable(),
  foto: z.string().max(500).optional().nullable(),
  id_instituicao: z.number().int().positive(),
});

export type AnimalInput = z.infer<typeof animalSchema>;