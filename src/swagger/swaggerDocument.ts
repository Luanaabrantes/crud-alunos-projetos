export const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API Alunos, Projetos e TODO List",
    version: "1.0.0",
    description:
      "API REST para gerenciamento de alunos, projetos, vínculos entre alunos e projetos, e lista de tarefas.",
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Servidor local",
    },
  ],
  tags: [
    {
      name: "Alunos",
      description: "Rotas para gerenciamento de alunos",
    },
    {
      name: "Projetos",
      description: "Rotas para gerenciamento de projetos",
    },
    {
      name: "AlunosProjetos",
      description: "Rotas para vínculo entre alunos e projetos",
    },
    {
      name: "Todos",
      description: "Rotas para gerenciamento de tarefas",
    },
  ],
  paths: {
    "/alunos": {
      get: {
        tags: ["Alunos"],
        summary: "Listar alunos",
        responses: {
          200: {
            description: "Lista de alunos retornada com sucesso",
          },
        },
      },
      post: {
        tags: ["Alunos"],
        summary: "Criar aluno",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                nome: "Luana Abrantes",
                email: "luana@email.com",
                ra: "123456",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Aluno criado com sucesso",
          },
          400: {
            description: "Dados obrigatórios não enviados",
          },
        },
      },
    },

    "/alunos/{id}": {
      get: {
        tags: ["Alunos"],
        summary: "Buscar aluno por ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Aluno encontrado",
          },
          404: {
            description: "Aluno não encontrado",
          },
        },
      },
      put: {
        tags: ["Alunos"],
        summary: "Atualizar aluno",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                nome: "Luana Abrantes Atualizada",
                email: "luana.atualizada@email.com",
                ra: "123456",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Aluno atualizado com sucesso",
          },
        },
      },
      delete: {
        tags: ["Alunos"],
        summary: "Deletar aluno",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Aluno deletado com sucesso",
          },
        },
      },
    },

    "/projetos": {
      get: {
        tags: ["Projetos"],
        summary: "Listar projetos",
        responses: {
          200: {
            description: "Lista de projetos retornada com sucesso",
          },
        },
      },
      post: {
        tags: ["Projetos"],
        summary: "Criar projeto",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                nome: "Projeto Sistema Acadêmico",
                descricao: "Sistema para gerenciar alunos, projetos e tarefas",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Projeto criado com sucesso",
          },
        },
      },
    },

    "/projetos/{id}": {
      get: {
        tags: ["Projetos"],
        summary: "Buscar projeto por ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Projeto encontrado",
          },
          404: {
            description: "Projeto não encontrado",
          },
        },
      },
      put: {
        tags: ["Projetos"],
        summary: "Atualizar projeto",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                nome: "Projeto Sistema Acadêmico Atualizado",
                descricao: "Descrição atualizada do projeto",
              },
            },
          },
        },
        responses: {
          200: {
            description: "Projeto atualizado com sucesso",
          },
        },
      },
      delete: {
        tags: ["Projetos"],
        summary: "Deletar projeto",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Projeto deletado com sucesso",
          },
        },
      },
    },

    "/alunos-projetos": {
      get: {
        tags: ["AlunosProjetos"],
        summary: "Listar vínculos entre alunos e projetos",
        responses: {
          200: {
            description: "Lista de vínculos retornada com sucesso",
          },
        },
      },
      post: {
        tags: ["AlunosProjetos"],
        summary: "Vincular aluno a um projeto",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                aluno_id: 1,
                projeto_id: 1,
                atividade: "Desenvolvedora Back-End",
              },
            },
          },
        },
        responses: {
          201: {
            description: "Aluno vinculado ao projeto com sucesso",
          },
          409: {
            description: "Aluno já vinculado ao projeto",
          },
        },
      },
    },

    "/alunos-projetos/{id}": {
      delete: {
        tags: ["AlunosProjetos"],
        summary: "Remover vínculo entre aluno e projeto",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Vínculo removido com sucesso",
          },
        },
      },
    },

    "/todos": {
      get: {
        tags: ["Todos"],
        summary: "Listar tarefas",
        responses: {
          200: {
            description: "Lista de tarefas retornada com sucesso",
          },
        },
      },
      post: {
        tags: ["Todos"],
        summary: "Criar tarefa",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                titulo: "Criar documentação da API",
                descricao: "Documentar as rotas no Swagger e no README",
                status: "pendente",
                aluno_id: 1,
                projeto_id: 1,
              },
            },
          },
        },
        responses: {
          201: {
            description: "Tarefa criada com sucesso",
          },
        },
      },
    },

    "/todos/{id}": {
      get: {
        tags: ["Todos"],
        summary: "Buscar tarefa por ID",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Tarefa encontrada",
          },
          404: {
            description: "Tarefa não encontrada",
          },
        },
      },
      put: {
        tags: ["Todos"],
        summary: "Atualizar tarefa",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              example: {
                titulo: "Criar documentação completa da API",
                descricao: "Atualizar Swagger e README com todas as rotas",
                status: "em_andamento",
                aluno_id: 1,
                projeto_id: 1,
              },
            },
          },
        },
        responses: {
          200: {
            description: "Tarefa atualizada com sucesso",
          },
        },
      },
      delete: {
        tags: ["Todos"],
        summary: "Deletar tarefa",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: {
              type: "integer",
            },
          },
        ],
        responses: {
          200: {
            description: "Tarefa deletada com sucesso",
          },
        },
      },
    },
  },
};