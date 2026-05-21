import { Request, Response } from "express";
import { db } from "../config/database";

export async function listarVinculos(req: Request, res: Response) {
  try {
    const [vinculos] = await db.query(`
      SELECT
        ap.id,
        ap.aluno_id,
        a.nome AS aluno_nome,
        ap.projeto_id,
        p.nome AS projeto_nome,
        ap.atividade,
        ap.created_at,
        ap.updated_at
      FROM alunos_projetos ap
      INNER JOIN alunos a ON a.id = ap.aluno_id
      INNER JOIN projetos p ON p.id = ap.projeto_id
    `);

    return res.json(vinculos);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao listar vínculos entre alunos e projetos",
      error,
    });
  }
}

export async function vincularAlunoProjeto(req: Request, res: Response) {
  try {
    const { aluno_id, projeto_id, atividade } = req.body;

    if (!aluno_id || !projeto_id || !atividade) {
      return res.status(400).json({
        mensagem: "aluno_id, projeto_id e atividade são obrigatórios",
      });
    }

    const [alunos] = await db.query("SELECT id FROM alunos WHERE id = ?", [aluno_id]);
    const listaAlunos = alunos as any[];

    if (listaAlunos.length === 0) {
      return res.status(404).json({
        mensagem: "Aluno não encontrado",
      });
    }

    const [projetos] = await db.query("SELECT id FROM projetos WHERE id = ?", [projeto_id]);
    const listaProjetos = projetos as any[];

    if (listaProjetos.length === 0) {
      return res.status(404).json({
        mensagem: "Projeto não encontrado",
      });
    }

    const [resultado] = await db.query(
      "INSERT INTO alunos_projetos (aluno_id, projeto_id, atividade) VALUES (?, ?, ?)",
      [aluno_id, projeto_id, atividade]
    );

    return res.status(201).json({
      mensagem: "Aluno vinculado ao projeto com sucesso",
      resultado,
    });
  } catch (error: any) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        mensagem: "Este aluno já está vinculado a este projeto",
      });
    }

    return res.status(500).json({
      mensagem: "Erro ao vincular aluno ao projeto",
      error,
    });
  }
}

export async function removerVinculo(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [resultado] = await db.query(
      "DELETE FROM alunos_projetos WHERE id = ?",
      [id]
    );

    return res.json({
      mensagem: "Vínculo removido com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao remover vínculo",
      error,
    });
  }
}