# Todo Backend API

This is my submission for the QSkill Internship — Slab 1 (Todo Backend). I built a REST API for a Todo application with JWT authentication using Node.js, Express, and MongoDB.

**Live API:** https://todo-backend-dzvg.onrender.com
**GitHub:** https://github.com/sahithya-lakku/todo-backend

> Note: this is hosted on Render's free tier, so if it's been idle for a while, the first request can take 30-50 seconds to respond while it spins back up. That's expected.

## Tech Stack
- Node.js + Express
- MongoDB (Atlas) + Mongoose
- JWT authentication with bcryptjs for password hashing

## What I Built
- User registration and login with JWT-based authentication
- Full CRUD for todos — create, read, update, delete
- Mark a todo as read
- Toggle a todo as completed
- All todo routes are protected — a user can only see and manage their own todos

## Project Structure
```
todo-backend/
├── config/db.js              # MongoDB connection
├── models/User.js            # User schema
├── models/Todo.js            # Todo schema
├── middleware/auth.js        # JWT verification middleware
├── controllers/authController.js
├── controllers/todoController.js
├── routes/authRoutes.js
├── routes/todoRoutes.js
├── server.js                 # App entry point
├── .env.example
└── package.json
```

## Running It Locally

```powershell
npm install
copy .env.example .env
```

Then fill in `.env` with real values:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_random_string
JWT_EXPIRES_IN=7d
```

Start the server:
```powershell
npm run dev
```

If it connects successfully, you'll see:
```
Server running on port 5000
MongoDB connected: <cluster-host>
```

## API Endpoints

### Auth
| Method | Route | Body | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | `{ name, email, password }` | Register a new user, returns a JWT |
| POST | `/api/auth/login` | `{ email, password }` | Log in, returns a JWT |

### Todos (require `Authorization: Bearer <token>` header)
| Method | Route | Body | Description |
|--------|-------|------|-------------|
| POST | `/api/todos` | `{ title, description }` | Create a todo |
| GET | `/api/todos` | — | Get all my todos |
| GET | `/api/todos/:id` | — | Get one todo |
| PUT | `/api/todos/:id` | `{ title?, description?, isCompleted? }` | Update a todo |
| DELETE | `/api/todos/:id` | — | Delete a todo |
| PATCH | `/api/todos/:id/read` | — | Mark a todo as read |

### Testing it myself
I tested every endpoint using Thunder Client / PowerShell's `Invoke-RestMethod` — registration, login, and full todo CRUD all work correctly, both locally and on the deployed Render URL.

Example (register):
```powershell
Invoke-RestMethod -Uri https://todo-backend-dzvg.onrender.com/api/auth/register -Method Post -ContentType "application/json" -Body '{"name":"Sahithya","email":"test@example.com","password":"password123"}'
```

Then on GitHub:
1. Go to https://github.com/new
2. Create a new repository, e.g. `todo-backend` (don't initialize with a README, since you already have one).
3. Copy the commands GitHub shows you, or run:

```powershell
git remote add origin https://github.com/sahithya-lakku/todo-backend.git
git branch -M main
git push -u origin main
```

Your `.env` file will NOT be pushed (it's in `.gitignore`) — that's intentional, so your real secrets stay off GitHub.

## 4. Deployment (free options)

**Database:** MongoDB Atlas (already set up above) — works for both local and deployed use.

**Backend hosting: Render.com (free tier)**
1. Go to https://render.com and sign in with GitHub.
2. Click "New +" → "Web Service" → select your `todo-backend` repo.
3. Settings:
   - Build Command: `npm install`
   - Start Command: `npm start`
4. Under "Environment", add the same variables from your `.env`:
   - `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`
   - (Render sets `PORT` automatically, so you don't need to add it)
5. Click "Create Web Service". Render will build and deploy — you'll get a live URL like `https://todo-backend-xxxx.onrender.com`.

**Alternative:** Railway.app works the same way and is also free-tier friendly if you'd rather use that.
