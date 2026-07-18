# Todo Backend API

A REST API for a Todo application with JWT authentication, built for the QSkill Internship (Slab 1).

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication (bcryptjs for password hashing)

## Features
- User registration & login (JWT-protected routes)
- Create, read, update, delete todos
- Mark a todo as read
- Toggle a todo as completed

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

## 1. Local Setup

**Prerequisites:** Node.js installed, and a MongoDB database (either local MongoDB or a free MongoDB Atlas cluster).

```powershell
# 1. Install dependencies
npm install

# 2. Create your .env file
copy .env.example .env
```

Open `.env` and fill in real values:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_random_string
JWT_EXPIRES_IN=7d
```

Getting a free `MONGO_URI`:
1. Go to https://www.mongodb.com/cloud/atlas/register and create a free account.
2. Create a free (M0) cluster.
3. Under "Database Access", create a user with a username/password.
4. Under "Network Access", add `0.0.0.0/0` (allow from anywhere) for development.
5. Click "Connect" → "Drivers" → copy the connection string, replacing `<username>` and `<password>`.

```powershell
# 3. Run the server (auto-restarts on file changes)
npm run dev

# or run without auto-restart
npm start
```

You should see:
```
Server running on port 5000
MongoDB connected: <your-cluster-host>
```

## 2. API Endpoints

### Auth
| Method | Route | Body | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | `{ name, email, password }` | Create a new user, returns a JWT |
| POST | `/api/auth/login` | `{ email, password }` | Log in, returns a JWT |

### Todos (all require `Authorization: Bearer <token>` header)
| Method | Route | Body | Description |
|--------|-------|------|-------------|
| POST | `/api/todos` | `{ title, description }` | Create a todo |
| GET | `/api/todos` | — | List all your todos |
| GET | `/api/todos/:id` | — | Get one todo |
| PUT | `/api/todos/:id` | `{ title?, description?, isCompleted? }` | Update a todo |
| DELETE | `/api/todos/:id` | — | Delete a todo |
| PATCH | `/api/todos/:id/read` | — | Mark a todo as read |

### Quick test with curl
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Sahithya\",\"email\":\"test@example.com\",\"password\":\"password123\"}"

# Login (copy the "token" from the response)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"

# Create a todo (replace TOKEN)
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d "{\"title\":\"Finish QSkill task\",\"description\":\"Slab 1\"}"

# Get all todos
curl http://localhost:5000/api/todos -H "Authorization: Bearer TOKEN"
```

You can also import these into Postman/Thunder Client instead of using curl.

## 3. Push to GitHub

From inside the `todo-backend` folder, in PowerShell:

```powershell
git init
git add .
git commit -m "Initial commit: Todo backend with JWT auth"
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

Note: Render's free tier spins down after inactivity, so the first request after idle time can take ~30-50 seconds to wake up. That's normal for a free-tier demo.

**Alternative:** Railway.app works the same way and is also free-tier friendly if you'd rather use that.

## 5. Submitting the task
Once deployed, you'll have:
- GitHub repo link (code)
- Live API URL (optional but a nice bonus for the submission)

Include both in your QSkill task submission along with a short note on the endpoints, per the assignment's deadline (6th August 2026).
