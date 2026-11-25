import "dotenv/config";
import app from "./app.js";
import prisma from "./prisma.js";

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  try {
    await prisma.$connect();
    console.log("Banco de dados conectado!");

    const server = app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });

    let encerrando = false;

    const encerrarServidor = (sinal: string) => {
      if (encerrando) {
        return;
      }

      encerrando = true;
      console.log(`\n${sinal} recebido. Encerrando servidor...`);

      server.close(async (erro) => {
        if (erro) {
          console.error("Erro ao encerrar o servidor:", erro);
          process.exitCode = 1;
        }

        try {
          await prisma.$disconnect();
          console.log("Banco de dados desconectado.");
        } catch (erro) {
          console.error("Erro ao desconectar o banco:", erro);
          process.exitCode = 1;
        }
      });
    };

    process.on("SIGINT", () => encerrarServidor("SIGINT"));
    process.on("SIGTERM", () => encerrarServidor("SIGTERM"));
  } catch (erro) {
    console.error("Erro ao iniciar a aplicação:", erro);

    try {
      await prisma.$disconnect();
    } catch (erroDesconexao) {
      console.error("Erro ao desconectar o banco:", erroDesconexao);
    }

    process.exitCode = 1;
  }
}

startServer();