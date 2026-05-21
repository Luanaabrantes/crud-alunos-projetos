import { Request, Response } from "express";
import { db } from "../config/database";

export async function listarTodos(req: Request, res: Response) {
  try {
    const [todos] = await db.query(`
      SELECT
        t.id,
        t.titulo,
        t.descricao,
        t.status,
        t.aluno_id,
        a.nome AS aluno_nome,
        t.projeto_id,
        p.nome AS projeto_nome,
        t.created_at,
        t.updated_at
      FROM todos t
      LEFT JOIN alunos a ON a.id = t.aluno_id
      INNER JOIN projetos p ON p.id = t.projeto_id
    `);

    return res.json(todos);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao listar tarefas",
      error,
    });
  }
}

export async function buscarTodoPorId(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [todos] = await db.query(
      `
      SELECT
        t.id,
        t.titulo,
        t.descricao,
        t.status,
        t.aluno_id,
        a.nome AS aluno_nome,
        t.projeto_id,
        p.nome AS projeto_nome,
        t.created_at,
        t.updated_at
      FROM todos t
      LEFT JOIN alunos a ON a.id = t.aluno_id
      INNER JOIN projetos p ON p.id = t.projeto_id
      WHERE t.id = ?
      `,
      [id]
    );

    const lista = todos as any[];

    if (lista.length === 0) {
      return res.status(404).json({
        mensagem: "Tarefa não encontrada",
      });
    }

    return res.json(lista[0]);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao buscar tarefa",
      error,
    });
  }
}

export async function criarTodo(req: Request, res: Response) {
  try {
    const { titulo, descricao, status, aluno_id, projeto_id } = req.body;

    if (!titulo || !projeto_id) {
      return res.status(400).json({
        mensagem: "Título e projeto_id são obrigatórios",
      });
    }

    const [projetos] = await db.query("SELECT id FROM projetos WHERE id = ?", [
      projeto_id,
    ]);

    const listaProjetos = projetos as any[];

    if (listaProjetos.length === 0) {
      return res.status(404).json({
        mensagem: "Projeto não encontrado",
      });
    }

    if (aluno_id) {
      const [alunos] = await db.query("SELECT id FROM alunos WHERE id = ?", [
        aluno_id,
      ]);

      const listaAlunos = alunos as any[];

      if (listaAlunos.length === 0) {
        return res.status(404).json({
          mensagem: "Aluno não encontrado",
        });
      }
    }

    const [resultado] = await db.query(
      "INSERT INTO todos (titulo, descricao, status, aluno_id, projeto_id) VALUES (?, ?, ?, ?, ?)",
      [titulo, descricao, status || "pendente", aluno_id || null, projeto_id]
    );

    return res.status(201).json({
      mensagem: "Tarefa criada com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao criar tarefa",
      error,
    });
  }
}

export async function atualizarTodo(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { titulo, descricao, status, aluno_id, projeto_id } = req.body;

    if (!titulo || !projeto_id) {
      return res.status(400).json({
        mensagem: "Título e projeto_id são obrigatórios",
      });
    }

    const [resultado] = await db.query(
      "UPDATE todos SET titulo = ?, descricao = ?, status = ?, aluno_id = ?, projeto_id = ? WHERE id = ?",
      [titulo, descricao, status, aluno_id || null, projeto_id, id]
    );

    return res.json({
      mensagem: "Tarefa atualizada com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao atualizar tarefa",
      error,
    });
  }
}

export async function deletarTodo(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [resultado] = await db.query("DELETE FROM todos WHERE id = ?", [id]);

    return res.json({
      mensagem: "Tarefa deletada com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao deletar tarefa",
      error,
    });
  }
}