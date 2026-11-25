import { z } from "zod";

function validarCNPJ(cnpj: string): boolean {
  if (!/^\d{14}$/.test(cnpj)) {
    return false;
  }

  if (/^(\d)\1{13}$/.test(cnpj)) {
    return false;
  }

  const calcularDigito = (base: string, pesos: number[]) => {
    const soma = base
      .split("")
      .reduce((total, numero, indice) => {
        return total + Number(numero) * pesos[indice];
      }, 0);

    const resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
  };

  const primeiroDigito = calcularDigito(
    cnpj.substring(0, 12),
    [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  const segundoDigito = calcularDigito(
    cnpj.substring(0, 12) + primeiroDigito,
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  return (
    cnpj.endsWith(`${primeiroDigito}${segundoDigito}`)
  );
}

export const instituicaoSchema = z.object({
  cnpj: z
    .string()
    .length(14, "O CNPJ deve possuir 14 dígitos.")
    .refine(validarCNPJ, "CNPJ inválido."),

  razao_social: z
    .string()
    .trim()
    .min(1, "A razão social é obrigatória.")
    .max(200),

  endereco: z
    .string()
    .trim()
    .min(1, "O endereço é obrigatório.")
    .max(255),

  foto: z
    .string()
    .trim()
    .max(500)
    .nullable()
    .optional(),
}).strict();

export type InstituicaoInput = z.infer<typeof instituicaoSchema>;