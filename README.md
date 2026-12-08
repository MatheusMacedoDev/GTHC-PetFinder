# GTHC PetFinder

Plataforma de adoção de animais que conecta abrigos e adotantes. Abrigos cadastram pets e analisam solicitações; adotantes exploram a vitrine e enviam pedidos de adoção.

## Pré-requisitos

- Node.js `26.13.0` ou superior
- pnpm `9.15.4` ou superior
- Docker com Compose

## Como executar

### Banco de dados

Na raiz do projeto:

```bash
cp .env.example .env
docker compose up -d
```

O Compose usa PostgreSQL `18.6`. O arquivo `.env` da raiz é usado pelo Compose; o `.env` do backend é usado pela API.

Se alterar `DB_USER` ou `DB_PASSWORD` na raiz, atualize o `DATABASE_URL` em `backend/.env` com os mesmos valores.

### Backend

```bash
cd backend
pnpm install
cp .env.example .env # Depois edite o .env com a conexão do PostgreSQL e um JWT_SECRET
pnpm exec prisma generate
pnpm exec prisma migrate deploy
pnpm run db:seed
pnpm dev
```

### Frontend

```bash
cd frontend
pnpm install
cp .env.example .env
pnpm dev
```

## Contas de teste

Após o seed:

- Abrigo: `camila@patasfelizes.com`
- Adotante: `marina.alves@example.com`

Senha: `pet12345`
