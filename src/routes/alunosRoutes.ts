import { Router } from "express";
import {
  listarAlunos,
  buscarAlunoPorId,
  criarAluno,
  atualizarAluno,
  deletarAluno,
} from "../controllers/alunosController";

const router = Router();

router.get("/", listarAlunos);
router.get("/:id", buscarAlunoPorId);
router.post("/", criarAluno);
router.put("/:id", atualizarAluno);
router.delete("/:id", deletarAluno);

export default router;