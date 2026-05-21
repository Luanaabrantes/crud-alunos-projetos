import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import alunosRoutes from "./routes/alunosRoutes";
import projetosRoutes from "./routes/projetosRoutes";
import alunosProjetosRoutes from "./routes/alunosProjetosRoutes";
import todosRoutes from "./routes/todosRoutes";
import { swaggerDocument } from "./swagger/swaggerDocument";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API de Alunos, Projetos e TODO List funcionando!",
  });
});

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/alunos", alunosRoutes);
app.use("/projetos", projetosRoutes);
app.use("/alunos-projetos", alunosProjetosRoutes);
app.use("/todos", todosRoutes);

export default app;