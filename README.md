# Bootcamp Full Stack API

API REST para gerenciamento de filmes e diretores, desenvolvida com Node.js, TypeScript, Express e Prisma.

## Tecnologias utilizadas

- **Node.js** com **TypeScript**
- **Express 5** — framework HTTP
- **Prisma** — ORM para banco de dados
- **PostgreSQL** — banco de dados relacional
- **Winston** — logging
- **Jest** — testes unitários
- **Docker** — containerização

## Funcionalidades principais

- CRUD completo de diretores e filmes
- Filtros por título, gênero e ano de lançamento
- Validação de dados via middleware
- Logs com Winston
- Testes unitários com 98% de cobertura
- Containerização com Docker

## Estrutura do projeto

```
├── prisma/
├── src/
│   ├── controllers/
│   ├── database/
│   ├── docs/
│   ├── generated/
│   ├── logger/
│   ├── middlewares/
│   ├── models/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── app.ts
│   └── server.ts
├── test/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── jest.config.ts
├── package.json
├── prisma.config.ts
├── README.md
└── tsconfig.json
```

## Regras de negócio

### Directors
- Não é permitido criar dois diretores com o mesmo nome
- Não é permitido deletar um diretor que possui filmes vinculados

### Movies
- Não é permitido criar um filme com um `directorId` inexistente
- Filmes podem ter o mesmo título quando há diferença em `releaseYear` e/ou `directorId`

## Como rodar com Docker

### Pré-requisitos

- Docker e Docker Compose instalados

### Passos

1. Clone o repositório
```bash
git clone https://github.com/ErosFranklin/Bootcamp-Full-Stack.git
cd Bootcamp-Full-Stack
```

2. Copie o arquivo de variáveis de ambiente
```bash
cp .env.example .env
```

3. Preencha as variáveis no `.env`
```env
DATABASE_URL="postgresql://<usuario>:<senha>@db:5432/<nome_do_banco>"
DB_USER=<usuario>
DB_PASSWORD=<senha>
DB_NAME=<nome_do_banco>
PORT=<porta>
```

4. Suba os containers
```bash
docker-compose up --build
```

5. Nas próximas vezes, basta rodar
```bash
docker-compose up
```

## Como rodar Localmente

### Pré-requisitos:
- Node.js e PostgreSQL instalados

1. Instale as dependências
```bash
npm install
```

2. Gere o client do Prisma
```bash
npx prisma generate
```

3. Rode as migrations
```bash
npx prisma migrate dev
```

4. Inicie o servidor
```bash
npm run dev
```

> Certifique-se de configurar o `.env` com `localhost` ao invés de `db` na `DATABASE_URL`


A API estará disponível em `http://localhost:3000`

> O Adminer (gerenciador visual do banco) estará disponível em `http://localhost:8081`

## Rotas da API

### Directors

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/directors` | Cria um novo diretor |
| GET | `/directors` | Lista todos os diretores |
| GET | `/directors/:id` | Busca um diretor pelo ID |
| PUT | `/directors/:id` | Atualiza o nome de um diretor |
| DELETE | `/directors/:id` | Remove um diretor |
| GET | `/directors/:id/movies` | Lista os filmes de um diretor |

### Movies

| Método | Rota | Descrição |
|--------|------|-----------|
| POST | `/movies` | Cria um novo filme |
| GET | `/movies` | Lista todos os filmes (suporta filtros) |
| GET | `/movies/:id` | Busca um filme pelo ID |
| PUT | `/movies/:id` | Atualiza um filme |
| DELETE | `/movies/:id` | Remove um filme |

#### Filtros disponíveis para `GET /movies`

| Query Param | Exemplo |
|-------------|---------|
| `title` | `/movies?title=Transformers` |
| `genre` | `/movies?genre=Action` |
| `releaseYear` | `/movies?releaseYear=2010` |

## Postman Collection

Importe o arquivo `docs/postman_collection.json` no Postman para testar todas as rotas da API.

### Exemplos de requisições

### POST /directors
![POST /directors](./src/docs/images/post-director.png)
### PUT /directors/:id
![PUT /directors/:id](./src/docs/images/put-director.png)
### GET /director/:id/movies
![GET /director](./src/docs/images/get-director-movies.png)
### POST /movies
![POST /movies](./src/docs/images/post-movie.png)
### PUT /movies/:id
![POST /movies](./src/docs/images/put-movie.png)
### GET /movies?title=Transformers I
![GET /movies?title=Transformers I](./src/docs/images/get-movies-title.png)

## Respostas de erro

| Status | Descrição |
|--------|-----------|
| 400 | Bad Request — dados inválidos ou ausentes |
| 404 | Not Found — recurso não encontrado |
| 409 | Conflict — recurso já existe ou possui dependências |
| 500 | Internal Server Error — erro interno do servidor |

Todas as respostas de erro seguem o padrão:
```json
{ "error": "Mensagem descritiva" }
```

## Como executar os testes

```bash
npm test
```

### Cobertura de testes

```bash
npm test -- --coverage
```
## Experiência
O desenvolvimento desse projeto foi algo muito importante para mim, pois foi a primeira vez que senti que, com esforço e dedicação, podemos chegar em qualquer lugar. Tive que sacrificar bastante para estar nesse bootcamp e quis me dedicar ao máximo, passando 6, 7, 8 horas na frente do computador, absorvendo cada oportunidade disponibilizada.
Aprendi coisas novas, conheci pessoas incríveis com quem pude trocar ideias e conhecimento — afinal, aprender sempre é bom, principalmente em uma área tão dinâmica como essa. Nem mesmo a faculdade me ensinou tantas coisas quanto aprendi aqui, e ainda quero continuar aprendendo, codando e construindo cada vez mais.
Acredito que essa experiência ainda está longe de acabar!

## Autor
Projeto desenvolvido por Eros Franklin
