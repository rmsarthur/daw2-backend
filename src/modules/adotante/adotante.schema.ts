import { z } from "zod";

function validarCPF(cpf: string): boolean {
  if (!/^\d{11}$/.test(cpf)) {
    return false;
  }

  if (/^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  const calcularDigito = (
    base: string,
    pesoInicial: number
  ): number => {
    let soma = 0;

    for (let i = 0; i < base.length; i++) {
      soma += Number(base[i]) * (pesoInicial - i);
    }

    const resto = (soma * 10) % 11;

    return resto === 10 ? 0 : resto;
  };

  const primeiroDigito = calcularDigito(
    cpf.substring(0, 9),
    10
  );

  const segundoDigito = calcularDigito(
    cpf.substring(0, 10),
    11
  );

  return (
    primeiroDigito === Number(cpf[9]) &&
    segundoDigito === Number(cpf[10])
  );
}

const adotanteBaseSchema = z.object({
  cpf: z
    .string()
    .length(11, "O CPF deve possuir 11 dígitos.")
    .refine(validarCPF, "CPF inválido."),

  nome: z.string().trim().min(1).max(200),

  endereco: z.string().trim().min(1).max(255),

  tipo_residencia: z.enum([
    "CASA",
    "APARTAMENTO",
    "CHACARA",
    "OUTRO",
  ]),

  possui_animais: z.boolean(),

  quantidade_animais: z.number().int().min(0),

  tipos_animais: z.string().trim().optional().nullable(),
});

export const adotanteSchema = adotanteBaseSchema.superRefine(
  (dados, ctx) => {
    if (!dados.possui_animais && dados.quantidade_animais !== 0) {
      ctx.addIssue({
        code: "custom",
        message:
          "A quantidade de animais deve ser zero quando não possui animais.",
        path: ["quantidade_animais"],
      });
    }

    if (dados.possui_animais && dados.quantidade_animais < 1) {
      ctx.addIssue({
        code: "custom",
        message:
          "A quantidade de animais deve ser maior que zero quando possui animais.",
        path: ["quantidade_animais"],
      });
    }
  }
);

export const atualizarAdotanteSchema = adotanteBaseSchema
  .partial()
  .superRefine((dados, ctx) => {
    if (
      dados.possui_animais === false &&
      dados.quantidade_animais !== undefined &&
      dados.quantidade_animais !== 0
    ) {
      ctx.addIssue({
        code: "custom",
        message:
          "A quantidade de animais deve ser zero quando não possui animais.",
        path: ["quantidade_animais"],
      });
    }

    if (
      dados.possui_animais === true &&
      dados.quantidade_animais !== undefined &&
      dados.quantidade_animais < 1
    ) {
      ctx.addIssue({
        code: "custom",
        message:
          "A quantidade de animais deve ser maior que zero quando possui animais.",
        path: ["quantidade_animais"],
      });
    }
  });

export type AdotanteInput = z.infer<typeof adotanteBaseSchema>;