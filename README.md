# Smart Notes Workspace - Backend

## Setup

1. Install dependencies

```
npm install
```

2. Create a `.env` file from `.env.example`

```
cp .env.example .env
```

3. Update `MONGO_URI` and `JWT_SECRET` if needed

4. Start the server

```
npm run dev
```

The server runs on `http://localhost:5000` by default.

## API Endpoints

- POST /auth/register
- POST /auth/login
- GET /auth/me
- GET /notes
- GET /notes/:id
- POST /notes
- PATCH /notes/:id
- DELETE /notes/:id
