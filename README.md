# 🧠 Cognitive AI Backend

Node.js + Express + MongoDB backend supporting User Auth, Sessions, and Message/Transcript management.

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Make sure MongoDB is running locally
# Default: mongodb://localhost:27017

# 3. Start the dev server
npm run dev
```

Server runs at: `http://localhost:5000`

---

## 🔐 Environment Variables (`.env`)

| Variable    | Default                                      |
|-------------|----------------------------------------------|
| PORT        | 5000                                         |
| MONGO_URI   | mongodb://localhost:27017/cognitive_ai        |
| JWT_SECRET  | cognitive_ai_super_secret_key_change_in_prod |

---

## 📡 API Reference

### AUTH — No token required

| Method | Endpoint           | Body                        | Description     |
|--------|--------------------|-----------------------------|-----------------|
| POST   | /api/auth/signup   | `{ name, email, password }` | Register user   |
| POST   | /api/auth/login    | `{ email, password }`       | Login, get JWT  |

---

### SESSIONS — 🔒 Requires: `Authorization: Bearer <token>`

| Method | Endpoint            | Body        | Description               |
|--------|---------------------|-------------|---------------------------|
| POST   | /api/sessions       | `{ title }` | Create a new session      |
| GET    | /api/sessions       | —           | Get all user sessions     |
| GET    | /api/sessions/:id   | —           | Get a single session      |

---

### MESSAGES — 🔒 Requires: `Authorization: Bearer <token>`

| Method | Endpoint                    | Body                          | Description                     |
|--------|-----------------------------|-------------------------------|---------------------------------|
| POST   | /api/messages               | `{ sessionId, content, role }` | Add message to a session       |
| GET    | /api/messages/:sessionId    | —                              | Get all messages in a session  |

`role` can be: `"user"` (default) | `"assistant"` | `"system"`

---

## 🔑 Auth Flow

1. **Signup** → receive JWT token
2. **Login** → receive JWT token
3. Include token in all protected requests:
   ```
   Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
   ```

---

## 📁 Project Structure

```
cognitive-backend/
├── server.js          # Entry point
├── db.js              # MongoDB connection
├── .env               # Environment variables
├── package.json
├── models/
│   ├── User.js        # name, email, password
│   ├── Session.js     # userId, title, status
│   └── Message.js     # sessionId, userId, role, content
├── middleware/
│   └── auth.js        # JWT verification
└── routes/
    ├── auth.js        # /api/auth/*
    ├── session.js     # /api/sessions/*
    └── message.js     # /api/messages/*
```
