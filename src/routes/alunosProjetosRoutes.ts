import { Router } from "express";
import {
  listarVinculos,
  vincularAlunoProjeto,
  removerVinculo,
} from "../controllers/alunosProjetosController";

const router = Router();

router.get("/", listarVinculos);
router.post("/", vincularAlunoProjeto);
router.delete("/:id", removerVinculo);

export default router;