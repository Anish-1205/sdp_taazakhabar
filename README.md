# TaazaKhabar

The backend for a stock-market news app focused on India. It collects news articles, uses a local Llama 3 model to turn them into stock insights, and lets users keep a stock wishlist.

> The frontend is not included. `TaazaKhabar/taazakhabar` is a Git submodule entry with no configured source, so it is empty after cloning.

> Generated analysis is informational and is not financial advice.

## Features

- Scheduled news collection from NewsAPI
- Background analysis through a local [Ollama](https://ollama.com/) `llama3` model
- User registration and login with JWT
- Per-user stock wishlist
- Wishlist email notifications through Gmail SMTP

## Tech stack

Node.js, Express, MongoDB with Mongoose, JWT, bcryptjs, Nodemailer, and Ollama.

## Getting started

You need Node.js, MongoDB, and Ollama.

```bash
ollama pull llama3
cd TaazaKhabar/backend/taazakhabar-backend
npm install
cp .env.example .env
npm start
```

The server runs on port 5000 unless `PORT` is set.

## Configuration

Set these values in `.env`. Never commit this file.

| Variable | Purpose |
| --- | --- |
| `PORT` | Server port, default `5000` |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random value used to sign tokens |
| `SMTP_USER` | Gmail address used to send email |
| `SMTP_PASS` | Gmail app password |
| `LLAMA_API_URL` | Not currently used, analysis calls Ollama at `127.0.0.1:11434` |
| `LLAMA_API_KEY` | Not currently used |

## API

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/register/register` | No | Create an account |
| `POST` | `/api/login/login` | No | Sign in |
| `GET` | `/api/news` | No | List news |
| `GET` | `/api/wishlist` | Yes | Get the wishlist |
| `POST` | `/api/wishlist` | Yes | Add a stock |
| `DELETE` | `/api/wishlist/:stock` | Yes | Remove a stock |

## Project structure

```text
TaazaKhabar/backend/taazakhabar-backend/
  config/        Database connection
  controllers/   Auth, news, analysis, and wishlist logic
  middleware/    JWT verification
  models/        User and News schemas
  routes/        API routes
  utils/         Email helper
  server.js      API server and background jobs
```
