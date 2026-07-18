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

## Deployment
- **Database:** MongoDB Atlas (free M0 cluster)
- **Hosting:** Render.com (free tier), auto-deploys from the `main` branch of this repo
- Environment variables (`MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`) are set directly in Render's dashboard, not committed to the repo