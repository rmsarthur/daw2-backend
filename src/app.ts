import express from "express";
import cors from "cors";
import instituicaoRoutes from "./modules/instituicao/instituicao.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import animalRoutes from "./modules/animal/animal.routes.js";
import vacinaRoutes from "./modules/vacina/vacina.routes.js";
import animalVacinaRoutes from "./modules/animalVacina/animalVacina.routes.js";
import adotanteRoutes from "./modules/adotante/adotante.routes.js";
import matchRoutes from "./modules/match/match.routes.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

const app = express();

app.use(cors({
  origin: "http://localhost:8080",
}));

app.use(express.json({ limit: "10kb" }));
                       
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
        
app.use("/instituicoes", instituicaoRoutes);
app.use("/auth", authRoutes);
app.use("/animais", animalRoutes);
app.use("/vacinas", vacinaRoutes);
app.use("/animal-vacinas", animalVacinaRoutes);
app.use("/adotantes", adotanteRoutes);
app.use("/matches", matchRoutes);
               
app.get("/api", (req, res) => {
  res.json({
    mensagem: "API Match de Adoção funcionando!",
  });
});
                      
app.use((req, res) => {
  res.status(404).json({
    erro: "Rota não encontrada.",
  });
});
                             
app.use(
  (
    err: unknown,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Erro interno:", err);

    if (res.headersSent) {
      return next(err);
    }

    return res.status(500).json({
      erro: "Erro interno do servidor.",
    });
  }
);

export default app;