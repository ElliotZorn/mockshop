# Mockshop

A minimal Next.js app using Prisma and PostgreSQL. The database runs in Docker;
the Next.js app runs locally.

## Getting started

Requirements: Node.js 20.9 or newer, npm, and Docker Compose.

```sh
cp .env.example .env
npm install
docker compose up -d --wait
npx prisma migrate deploy
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The product list is read
from PostgreSQL on each request. To add products, run `npx prisma studio` and
create a Product with a name and a price in cents.

The credentials in the Compose file and `.env.example` are for local
development only. Change them for other environments. PostgreSQL is exposed
only on the host's loopback interface. Data persists in the `postgres_data`
Docker volume; run `docker compose down` to stop the database, or
`docker compose down -v` to also delete its data.

For production builds, run `npm run build` followed by `npm start`. Run
`npm run lint` to check the application.