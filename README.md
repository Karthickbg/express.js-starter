# Messenger Base

A TypeScript and Express-based messaging backend for a media-capable scheduler application. It uses PostgreSQL with Prisma for persistent data and Redis for application infrastructure.

## Features

- Express HTTP server written in TypeScript
- PostgreSQL persistence through Prisma
- Redis connection on server startup
- Data models for users, conversations, conversation members, messages, attachments, delivery statuses, and outbox events
- JSON request handling and static file support
- Development server with automatic reload
- Database migrations through Prisma

## Tech Stack

- Node.js
- TypeScript
- Express
- Prisma
- PostgreSQL
- Redis

## Primitives

The Prisma schema includes:

- `User`
- `Conversation`
- `ConversationMember`
- `Message`
- `MessageStatus`
- `Attachment`
- `OutboxEvent`

## Prerequisites

- Node.js 18 or newer
- npm
- PostgreSQL
- Redis

## Environment Configuration

Create a `.env` file in the project root:

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?schema=public"
REDIS_URL="redis://127.0.0.1:6379"
PORT=3000
NODE_ENV=development
JWT_SECRET="replace-with-a-secure-random-value"
ENVIRONMENT=development
```

- `DATABASE_URL` is required for Prisma and PostgreSQL connections.
- `REDIS_URL` defaults to `redis://localhost:6379` when omitted.
- `PORT` defaults to `3000`.
- `JWT_SECRET` is reserved for application authentication configuration.

## Installation

```powershell
npm install
```

Apply the database migrations:

```powershell
npm run db:migrate
```

The migration command runs the Prisma migrations against the database configured by `DATABASE_URL`.

## Running the Server

Development mode with automatic reload:

```powershell
npm run dev
```

Production build and start:

```powershell
npm run build
npm start
```

The server listens on `http://localhost:3000` by default.

## API

The initial routes are:

| Method | Route | Response |
| --- | --- | --- |
| `GET` | `/` | `{ "Express": "OK" }` |
| `GET` | `/users` | `{ "message": "respond with a resource" }` |

Static files are served from the `public` directory.

## Database Commands

Generate the Prisma client and compile the project:

```powershell
npm run build
```

Deploy migrations:

```powershell
npm run db:migrate
```

The migration files and schema are located in `prisma/`.

## Project Structure

```text
.
├── prisma/
│   ├── migrations/
│   └── schema.prisma
├── public/
├── src/
│   ├── bin/www.ts
│   ├── routes/
│   ├── app.ts
│   ├── db.ts
│   └── redist.ts
├── package.json
└── tsconfig.json
```

## Development Notes

- Prisma migrations run automatically before `npm run dev` and `npm start` through npm lifecycle scripts.
- Redis must be running before the server starts.
- Keep secrets in `.env`; `.env` is excluded from Git.
