# TD-backend / Sistema de Matrícula

Projeto dividido em duas partes:
- `backend`: API em Node.js + TypeScript + Express
- `projetoFrontend`: interface em Vue 3 + Vuetify + Vite

## Pré-requisitos

- Node.js `20+` (recomendado: LTS)
- npm (vem com o Node.js)

## Instalação

Na raiz do projeto, execute:

```bash
npm --prefix backend install
npm --prefix projetoFrontend install
```

## Como executar (desenvolvimento)

Use dois terminais.

Terminal 1 (backend):

```bash
npm --prefix backend run dev
```

API disponível em: `http://localhost:3000`

Terminal 2 (frontend):

```bash
npm --prefix projetoFrontend run dev
```

Frontend disponível na URL exibida pelo Vite (normalmente `http://localhost:5173`).

## Integração frontend -> backend

O frontend usa, por padrão:
- `http://localhost:3000`

Para mudar a URL da API, crie o arquivo:
- `projetoFrontend/.env`

Com o conteúdo:

```env
VITE_API_URL=http://SEU_HOST:3000
```

Exemplo em rede local:

```env
VITE_API_URL=http://192.168.1.10:3000
```

## Endpoints principais

- `GET /cursos` retorna:

```json
{
  "cursos": ["ADS", "Engenharia de Software", "Ciência da Computação"]
}
```

- `POST /matricula` recebe:

```json
{
  "nome": "Nome do Aluno",
  "email": "aluno@email.com",
  "curso": "ADS"
}
```

## Problemas comuns

- Porta `3000` ocupada:
  - altere a porta no `backend/src/server.ts`
- Frontend sem conectar no backend:
  - confirme se backend está rodando
  - valide `VITE_API_URL` no `projetoFrontend/.env`
  - reinicie o frontend após alterar `.env`
