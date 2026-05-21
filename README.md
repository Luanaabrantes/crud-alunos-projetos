# API CRUD - Alunos, Projetos e TODO List

API REST desenvolvida com Node.js, Express, TypeScript e MySQL, sem utilização de Prisma.

## Objetivo

Este projeto tem como objetivo realizar o CRUD completo das entidades Aluno, Projeto/Grupo e TODO List, incluindo o vínculo entre aluno e projeto e a atividade desempenhada pelo aluno dentro do projeto.

## Tecnologias utilizadas

- Node.js
- Express
- TypeScript
- MySQL
- mysql2
- dotenv
- cors
- swagger-ui-express
- REST Client

## Entidades

### Aluno

Representa os alunos cadastrados no sistema.

Campos principais:

- id
- nome
- email
- ra
- created_at
- updated_at

### Projeto

Representa os grupos ou projetos cadastrados.

Campos principais:

- id
- nome
- descricao
- created_at
- updated_at

### Alunos_Projetos

Representa o vínculo entre aluno e projeto.

Campos principais:

- id
- aluno_id
- projeto_id
- atividade
- created_at
- updated_at

Essa tabela atende aos requisitos:

- aluno vinculado ao projeto;
- atividade que o aluno desempenha no projeto.

### TODO List

Representa as tarefas do projeto.

Campos principais:

- id
- titulo
- descricao
- status
- aluno_id
- projeto_id
- created_at
- updated_at

## Relacionamentos

- Um aluno pode participar de vários projetos.
- Um projeto pode possuir vários alunos.
- A tabela alunos_projetos registra o vínculo entre alunos e projetos.
- Cada vínculo possui o campo atividade, informando a função do aluno no projeto.
- Uma tarefa pertence a um projeto.
- Uma tarefa pode ser atribuída a um aluno.

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone LINK_DO_REPOSITORIO
cd NOME_DA_PASTA