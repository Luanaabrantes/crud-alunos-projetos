import { Request, Response } from "express";
import { db } from "../config/database";

export async function listarProjetos(req: Request, res: Response) {
  try {
    const [projetos] = await db.query("SELECT * FROM projetos");

    return res.json(projetos);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao listar projetos",
      error,
    });
  }
}

export async function buscarProjetoPorId(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [projetos] = await db.query("SELECT * FROM projetos WHERE id = ?", [id]);

    const lista = projetos as any[];

    if (lista.length === 0) {
      return res.status(404).json({
        mensagem: "Projeto não encontrado",
      });
    }

    return res.json(lista[0]);
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao buscar projeto",
      error,
    });
  }
}

export async function criarProjeto(req: Request, res: Response) {
  try {
    const { nome, descricao } = req.body;

    if (!nome) {
      return res.status(400).json({
        mensagem: "Nome do projeto é obrigatório",
      });
    }

    const [resultado] = await db.query(
      "INSERT INTO projetos (nome, descricao) VALUES (?, ?)",
      [nome, descricao]
    );

    return res.status(201).json({
      mensagem: "Projeto criado com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao criar projeto",
      error,
    });
  }
}

export async function atualizarProjeto(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const { nome, descricao } = req.body;

    if (!nome) {
      return res.status(400).json({
        mensagem: "Nome do projeto é obrigatório",
      });
    }

    const [resultado] = await db.query(
      "UPDATE projetos SET nome = ?, descricao = ? WHERE id = ?",
      [nome, descricao, id]
    );

    return res.json({
      mensagem: "Projeto atualizado com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao atualizar projeto",
      error,
    });
  }
}

export async function deletarProjeto(req: Request, res: Response) {
  try {
    const { id } = req.params;

    const [resultado] = await db.query("DELETE FROM projetos WHERE id = ?", [id]);

    return res.json({
      mensagem: "Projeto deletado com sucesso",
      resultado,
    });
  } catch (error) {
    return res.status(500).json({
      mensagem: "Erro ao deletar projeto",
      error,
    });
  }
}