import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../src/prisma.js";

async function main() {
  const nome = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const senha = process.env.ADMIN_PASSWORD;

  if (!nome || !email || !senha) {
    throw new Error(
      "Configure ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD no .env."
    );
  }

  if (senha.length < 6) {
    throw new Error("A senha do administrador deve ter pelo menos 6 caracteres.");
  }

  const usuarioExistente = await prisma.usuario.findUnique({
    where: { email },
  });

  if (usuarioExistente) {
    if (usuarioExistente.tipo !== "ADMIN") {
      throw new Error(
        "O e-mail informado já pertence a um usuário que não é ADMIN."
      );
    }

    console.log("Administrador inicial já cadastrado.");
    return;
  }

  const senhaHash = await bcrypt.hash(senha, 10);

  await prisma.usuario.create({
    data: {
      nome,
      email,
      senha: senhaHash,
      tipo: "ADMIN",
      id_instituicao: null,
    },
  });

  console.log("Administrador inicial criado com sucesso!");
}

main()
  .catch((error) => {
    console.error("Erro ao executar Seed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });