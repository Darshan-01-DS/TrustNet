# DevKraft — Professional Ecosystem Platform

> Connect · Grow · Collaborate · Promote

A full-stack professional ecosystem platform built for the **DevKraft Hackathon**. Features role-based authentication (User/Company), face verification, company dashboard with event management, job postings, and sponsored promotions.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **MongoDB** (Atlas or local) — _can be configured later_

### Setup

```bash
# 1. Install all dependencies
npm run install:all

# 2. Configure environment
# Edit .env with your MongoDB connection string (when ready)

# 3. Start development servers (client + server concurrently)
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/api/health

---

## 🏗️ Architecture

```
├── client/              # Vite + React + Tailwind CSS
│   ├── src/
│   │   ├── components/  # Reusable UI (Navbar, Modal, FaceAuth)
│   │   ├── context/     # AuthContext (JWT + role state)
│   │   ├── pages/       # Login, Signup, Company Dashboard
│   │   └── utils/       # API client, constants
│   └── ...
│
├── server/              # Fastify + Mongoose
│   ├── config/          # MongoDB connection
│   ├── models/          # 7 Mongoose schemas
│   ├── routes/          # API endpoints
│   ├── plugins/         # JWT auth decorators
│   └── index.js         # Server entry
│
└── .env                 # Environment configuration
```

## 📊 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vite + React 19 + Tailwind CSS |
| Backend | Fastify 5 + JWT |
| Database | MongoDB + Mongoose 8 |
| Auth | Email + Password + FaceIO (face verification) |
| Icons | Lucide React |
| Notifications | React Hot Toast |

## 🗄️ Database Collections

| Collection | Purpose |
|-----------|---------|
| `users` | All registered users (role: user/company) |
| `companies` | Company profiles (linked to user owner) |
| `events` | Company-organized events |
| `jobs` | Job postings by companies |
| `posts` | Company posts & sponsored promotions |
| `applicants` | Job applications |
| `registrations` | Event registrations |

## 🔑 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|---------|------|-------------|
| POST | `/api/auth/signup` | - | Register (email + role + face) |
| POST | `/api/auth/login` | - | Login (email + password + face) |
| GET | `/api/auth/me` | JWT | Current user |
| GET | `/api/companies/me` | Company | Company profile + stats |
| PUT | `/api/companies/me` | Company | Update profile |
| POST | `/api/companies/me/logo` | Company | Upload logo |
| POST | `/api/companies/me/documents` | Company | Add document |
| GET | `/api/events` | Company | List events |
| POST | `/api/events` | Company | Create event |
| POST | `/api/events/:id/register` | JWT | Register for event |
| GET | `/api/jobs` | Company | List jobs |
| POST | `/api/jobs` | Company | Create job |
| POST | `/api/jobs/:id/apply` | JWT | Apply for job |
| GET | `/api/posts` | Company | List posts |
| POST | `/api/posts` | Company | Create post |

## 🔐 Security

- **JWT Authentication** with role-based access control
- **FaceIO Integration** for identity verification (configurable)
- **Unique indexes** on email + faceHash to prevent duplicates
- **CORS** configured for dev environment
- **Password hashing** with SHA-256

## 🌐 Face Verification Setup

1. Create account at [console.faceio.net](https://console.faceio.net)
2. Create application → get **Public App ID**
3. Add to `.env`: `VITE_FACEIO_PUBLIC_ID=your-app-id`
4. Uncomment FaceIO script in `client/index.html`

> Without FaceIO configured, the app uses simulated verification.

## 📦 Deployment

Built for **Google Cloud Run** deployment:

```bash
# Build frontend
cd client && npm run build

# Start production server
cd server && npm start
```

---

**Built for DevKraft Hackathon** 🏆
