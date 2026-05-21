import { Router } from "express";
import {
  listarProjetos,
  buscarProjetoPorId,
  criarProjeto,
  atualizarProjeto,
  deletarProjeto,
} from "../controllers/projetosController";

const router = Router();

router.get("/", listarProjetos);
router.get("/:id", buscarProjetoPorId);
router.post("/", criarProjeto);
router.put("/:id", atualizarProjeto);
router.delete("/:id", deletarProjeto);

export default router;