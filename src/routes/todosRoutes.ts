import { Router } from "express";
import {
  listarTodos,
  buscarTodoPorId,
  criarTodo,
  atualizarTodo,
  deletarTodo,
} from "../controllers/todosController";

const router = Router();

router.get("/", listarTodos);
router.get("/:id", buscarTodoPorId);
router.post("/", criarTodo);
router.put("/:id", atualizarTodo);
router.delete("/:id", deletarTodo);

export default router;