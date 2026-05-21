import { Request, Response } from "express";
import { db } from "../config/database";

export async function listarAlunos(req: Request, res: Response) {
  try {
    const [alunos] = await db.query("SELECT * FROM alunos");

    return res.json(alunos);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao listar alunos",
      error,
    });
  }
}

export async function buscarAlunoPorId(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [alunos] = await db.query("SELECT * FROM alunos WHERE id = ?", [id]);

    const lista = alunos as any[];

    if (lista.length === 0) {
      return res.status(404).json({
        mensagem: "Aluno não encontrado",
      });
    }

    return res.json(lista[0]);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao buscar aluno",
      error,
    });
  }
}

export async function criarAluno(req: Request, res: Response) {
  try {
    const { nome, email, ra } = req.body;

    if (!nome || !email || !ra) {
      return res.status(400).json({
        mensagem: "Nome, email e RA são obrigatórios",
      });
    }

    const [resultado] = await db.query(
      "INSERT INTO alunos (nome, email, ra) VALUES (?, ?, ?)",
      [nome, email, ra]
    );

    return res.status(201).json({
      mensagem: "Aluno criado com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao criar aluno",
      error,
    });
  }
}

export async function atualizarAluno(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { nome, email, ra } = req.body;

    if (!nome || !email || !ra) {
      return res.status(400).json({
        mensagem: "Nome, email e RA são obrigatórios",
      });
    }

    const [resultado] = await db.query(
      "UPDATE alunos SET nome = ?, email = ?, ra = ? WHERE id = ?",
      [nome, email, ra, id]
    );

    return res.json({
      mensagem: "Aluno atualizado com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao atualizar aluno",
      error,
    });
  }
}

export async function deletarAluno(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [resultado] = await db.query("DELETE FROM alunos WHERE id = ?", [id]);

    return res.json({
      mensagem: "Aluno deletado com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao deletar aluno",
      error,
    });
  }
}