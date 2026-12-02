# 🚀 Be Social

**🤖 AI-Powered Social Media Automation & Scheduling Platform**

Be Social is a full-stack TypeScript web application that lets creators and teams connect social media accounts, generate posts and visuals with AI, and schedule or publish content across multiple platforms from one workspace.

---

## 📑 Table of Contents

- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Project Structure](#-project-structure)
- [📋 Prerequisites](#-prerequisites)
- [🏁 Getting Started](#-getting-started)
- [🔐 Environment Variables](#-environment-variables)
- [📡 API Reference](#-api-reference)
- [☁️ Deployment (Vercel)](#️-deployment-vercel)
- [📜 Scripts](#-scripts)
- [⚖️ License](#️-license)

---

## ✨ Features

### 🔐 Authentication & Security
- 📧 **Email Verification via OTP**: Account registration sends a 6-digit verification code via SMTP (`nodemailer`) with a 5-minute expiry, 60-second resend cooldown, and 5-attempt lockout.
- 🍪 **Session Management**: `bcryptjs`-hashed passwords (12 salt rounds), strong password validation, and JWT authentication stored in `httpOnly` cookies (`SameSite=None; Secure` in HTTPS production).
- 🔑 **Password Recovery**: Forgot-password and token-based reset flow with `tokenVersion` invalidation across active sessions.
- 🛡️ **Rate Limiting & Security Headers**: Endpoint-specific `express-rate-limit` policies on auth routes and security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

### 🔗 Social Account OAuth & Management
- 🌐 **Multi-Platform Integration**: Connect **Twitter / X** 🐦, **LinkedIn** 💼, **Facebook** 👥, and **Instagram** 📸 accounts via [Zernio](https://zernio.com) OAuth workspaces.
- 🔄 **Account Sync & Disconnect**: Sync connected profiles into MongoDB and disconnect linked accounts from both the database and Zernio.

### 🎨 AI Studio (`/ai-composer`)
- ✍️ **AI Post Copywriting**: Generates platform-ready social copy with hashtags and complementary image prompts using Google Gemini (`gemini-3.5-flash-lite` with automatic fallback to `gemini-3.1-flash-lite` and `gemini-3-flash-preview`).
- 🎭 **Tone Presets**: Choose from `Professional`, `Creative`, `Funny`, `Minimalist`, and `Excited`.
- 🖼️ **AI Image Generation**: Optional visual generation powered by Cloudflare Workers AI (`@cf/black-forest-labs/flux-1-schnell`, `@cf/black-forest-labs/flux-2-klein-4b`, `@cf/leonardo/lucid-origin`) with fallback to Gemini image models (`gemini-3.1-flash-lite-image`, `gemini-3.1-flash-image`, `gemini-2.5-flash-image`).
- 🕘 **Generation History**: Saves generated drafts in MongoDB so you can review and schedule any past generation directly from a modal.

### 📅 Post Scheduler & Automated Publishing (`/schedule`)
- 📝 **Multi-Channel Composer**: Select one or more connected platforms, compose content with a 280-character indicator, attach images or videos, and pick a scheduled date and time.
- ☁️ **Cloud Media Storage**: Uploads attached media and AI-generated images to **Cloudinary**, with automatic fallback to **Zernio** presigned media storage.
- ⚙️ **Reliable Publishing Pipeline**:
  - 📤 Schedules posts directly via Zernio when connected accounts exist, or queues locally for due-time dispatch.
  - ⏰ Runs an in-process `node-cron` worker every minute in non-serverless environments.
  - 🔒 Exposes a `CRON_SECRET`-protected `/api/cron/publish-posts` endpoint for Vercel Cron jobs and performs serverless-safe on-demand synchronization (`syncUserDuePosts`) with atomic status locking.
- 📊 **Live Queues**: View `Upcoming Queue` (`scheduled` / `publishing`) and `Published History` (`published` / `failed` with error details), polling every 10 seconds.

### 📈 Dashboard & Theme Support (`/dashboard`)
- 🧭 **Workspace Overview**: Real-time counts for Scheduled Posts, Published Posts, and Connected Accounts, plus a recent `POST_PUBLISHED` activity feed.
- 🌗 **Light & Dark Mode**: Persistent theme switching stored in `localStorage` (`besocial-theme`) with system color-scheme detection.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| 🖥️ **Frontend** | React 19, TypeScript, Vite 8, Tailwind CSS v4, React Router v7, Axios, Framer Motion, Lucide React, Simple Icons, React Hot Toast |
| ⚙️ **Backend** | Node.js (>= 20), Express 5, TypeScript, MongoDB, Mongoose 9, Multer, `node-cron`, `express-rate-limit` |
| 🔐 **Auth & Email** | JWT (`jsonwebtoken`), `bcryptjs`, `cookie-parser`, Nodemailer (SMTP) |
| 🤖 **AI & Media** | `@google/genai` (Gemini), Cloudflare Workers AI REST API, Cloudinary |
| 📣 **Social Publishing** | `@zernio/node` SDK |
| 🚀 **Deployment** | Vercel (Frontend SPA + Backend Serverless Functions & Cron) |

---

## 📁 Project Structure

```text
Be Social/
├── Client/                         # React + Vite + TypeScript frontend
│   ├── public/
│   ├── src/
│   │   ├── api/                    # Configured Axios instance & 401 interceptor
│   │   ├── assets/                 # Logos, images, and platform definitions
│   │   ├── Components/             # Layout, Navbar, Sidebar, landing sections, UI primitives
│   │   ├── context/                # AuthContext & ThemeContext
│   │   ├── Pages/                  # Home, Auth pages, Dashboard, Accounts, Scheduler, AIComposer
│   │   ├── utils/                  # Client-side auth validation helpers
│   │   ├── App.tsx                 # Route definitions & lazy-loaded pages
│   │   └── main.tsx
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json                 # SPA rewrites, asset caching, and security headers
│   └── vite.config.ts              # Vite + Tailwind v4 + /api dev proxy
│
└── server/                         # Express 5 + TypeScript backend
    ├── config/                     # MongoDB connection cache, Cloudinary, Multer, Zernio client
    ├── controllers/                # Auth, OAuth, Accounts, Posts/AI, Activity handlers
    ├── middlewares/                # JWT protect middleware & rate limiters
    ├── models/                     # User, Account, Post, Generation, ActivityLog schemas
    ├── routes/                     # Express routers (/api/auth, /oauth, /accounts, /posts, /activity, /cron)
    ├── services/                   # Nodemailer email templates & post scheduler service
    ├── utils/                      # OTP/token hashing, validation, CORS & cookie helpers
    ├── .env.example
    ├── package.json
    ├── server.ts                   # App entry point (local server & Vercel serverless export)
    ├── tsconfig.json
    └── vercel.json                 # Vercel Cron schedule for /api/cron/publish-posts
```

---

## 📋 Prerequisites

- 🟢 **Node.js** `>= 20.0.0` and **npm**
- 🍃 **MongoDB** database (e.g., MongoDB Atlas)
- 🔗 **Zernio** API key for social OAuth & post publishing
- 🧠 **Google Gemini** API key for AI text generation (and fallback image generation)
- 📧 **SMTP Credentials** (e.g., Gmail App Password) for OTP verification and password reset emails
- ☁️ *(Optional)* **Cloudflare Account ID & API Token** for Workers AI image generation
- 🖼️ *(Optional)* **Cloudinary** credentials for persistent media hosting

---

## 🏁 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/atharva706/Be-Social.git
cd "Be Social"
```

### 2️⃣ Set up the Backend (`server`)

```bash
cd server
npm install
```

Create `server/.env` from the example file and fill in your credentials:

```bash
cp .env.example .env
```

Start the backend development server (runs on `http://localhost:3001`):

```bash
npm run dev
```

### 3️⃣ Set up the Frontend (`Client`)

In a new terminal window:

```bash
cd Client
npm install
```

Create `Client/.env` from the example file:

```bash
cp .env.example .env
```

Start the frontend development server (runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:3001`):

```bash
npm run dev
```

---

## 🔐 Environment Variables

### ⚙️ Backend (`server/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | ➖ No | Server port (defaults to `3001`) |
| `NODE_ENV` | ➖ No | `development` or `production` |
| `MONGODB_URI` | ✅ Yes | MongoDB connection string |
| `CLIENT_URL` | ✅ Yes | Allowed frontend origin(s) for CORS; supports comma-separated URLs (first URL is used for email/redirect links) |
| `JWT_SECRET` | ✅ Yes | Secret key used to sign JWTs and HMAC-hash OTPs |
| `JWT_EXPIRES_IN` | ➖ No | JWT lifetime (defaults to `7d`) |
| `CRON_SECRET` | 🚀 Prod | Bearer secret protecting `/api/cron/publish-posts` (required in production) |
| `EMAIL_HOST` | ✅ Yes | SMTP server host (defaults to `smtp.gmail.com`) |
| `EMAIL_PORT` | ➖ No | SMTP port (defaults to `587`; uses TLS when `465`) |
| `EMAIL_USER` | ✅ Yes | SMTP username / sender email |
| `EMAIL_PASSWORD` | ✅ Yes | SMTP password or app password |
| `EMAIL_FROM` | ➖ No | Custom `From` header (defaults to `"Scheduler" <EMAIL_USER>`) |
| `ZERNIO_API_KEY` | ✅ Yes | API key for Zernio social OAuth and publishing |
| `GEMINI_API_KEY` | ✅ Yes | Google Gemini API key for AI content generation |
| `CLOUDFLARE_ACCOUNT_ID` | ➖ No | Cloudflare account ID for primary AI image generation |
| `CLOUDFLARE_API_TOKEN` | ➖ No | Cloudflare API token for Workers AI image generation |
| `CLOUDINARY_CLOUD_NAME` | ➖ No | Cloudinary cloud name for media uploads |
| `CLOUDINARY_API_KEY` | ➖ No | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | ➖ No | Cloudinary API secret (falls back to Zernio storage if omitted) |

### 🖥️ Frontend (`Client/.env`)

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | 🚀 Prod | Deployed backend base URL (e.g., `https://your-api.vercel.app`). In local dev, leave empty or set `http://localhost:3001` (Vite proxies `/api`). |

---

## 📡 API Reference

### 💚 Health & Status
- `GET /` — Basic server status check (`Server is Live!`)
- `GET /ping` — Liveness ping (`pong`)
- `GET /api/health` — Returns API status, MongoDB connection state, and timestamp

### 🔐 Authentication (`/api/auth`)
- `POST /api/auth/register` — Register a new user and send verification OTP
- `POST /api/auth/verify-email` — Verify 6-digit email OTP and issue auth cookie
- `POST /api/auth/resend-otp` — Resend verification OTP (rate-limited with 60s cooldown)
- `POST /api/auth/login` — Authenticate verified user and set `httpOnly` JWT cookie
- `POST /api/auth/logout` — Clear auth cookie
- `POST /api/auth/forgot-password` — Send password reset email link
- `POST /api/auth/reset-password/:token` — Reset password and increment `tokenVersion`
- `GET /api/auth/me` — Get current authenticated user *(🔒 Protected)*

### 🔗 Social OAuth & Accounts (`/api/oauth`, `/api/accounts`)
- `GET /api/oauth/:platform/url` — Generate Zernio OAuth URL for a platform *(🔒 Protected)*
- `GET /api/oauth/sync` — Sync connected Zernio accounts into MongoDB *(🔒 Protected)*
- `GET /api/accounts` — List user's connected social accounts *(🔒 Protected)*
- `POST /api/accounts` — Add a social account record *(🔒 Protected)*
- `DELETE /api/accounts/:id` — Disconnect and delete account from MongoDB & Zernio *(🔒 Protected)*

### 📝 Posts, AI & Activity (`/api/posts`, `/api/activity`, `/api/cron`)
- `GET /api/posts` — Sync due posts and return user's posts sorted by `scheduledFor` *(🔒 Protected)*
- `POST /api/posts` — Schedule a post with optional `media` upload (`multipart/form-data` or JSON) *(🔒 Protected)*
- `POST /api/posts/generate` — Generate AI post text (and optional image) via Gemini / Cloudflare *(🔒 Protected)*
- `GET /api/posts/generations` — List user's saved AI generations *(🔒 Protected)*
- `GET /api/activity` — Sync due posts and return latest 10 activity logs *(🔒 Protected)*
- `GET` / `POST /api/cron/publish-posts` — Execute scheduled post processing *(🔑 Requires `Authorization: Bearer <CRON_SECRET>` in production)*

---

## ☁️ Deployment (Vercel)

Both `Client/` and `server/` are configured for independent Vercel deployments:

1. **⚙️ Deploy the Backend (`server/`)**:
   - Set the Vercel Root Directory to `server`.
   - Configure all required backend environment variables in Vercel Project Settings (ensure `CLIENT_URL` matches your deployed frontend origin and `CRON_SECRET` is set).
   - `server/vercel.json` configures a Vercel Cron job hitting `/api/cron/publish-posts` (`0 0 * * *`).
   - When `VERCEL` is set, the backend automatically skips in-process `node-cron`, caches the MongoDB connection across invocations, enables `trust proxy`, and caps `multer` uploads at 4.5 MB to match Vercel serverless payload limits.

2. **🖥️ Deploy the Frontend (`Client/`)**:
   - Set the Vercel Root Directory to `Client`.
   - Set `VITE_API_BASE_URL` to your deployed backend URL (without a trailing slash).
   - `Client/vercel.json` handles client-side SPA routing rewrites, immutable asset caching, and security headers.

---

## 📜 Scripts

### ⚙️ Backend (`server/`)
| Script | Command | Description |
| --- | --- | --- |
| `dev` | `npm run dev` | 🔥 Run Express server with `nodemon` + `tsx` hot reload |
| `build` | `npm run build` | 🏗️ Compile TypeScript to `dist/` |
| `start` | `npm start` | ▶️ Run compiled production build (`node dist/server.js`) |
| `typecheck` | `npm run typecheck` | 🔍 Run TypeScript type checking (`tsc --noEmit`) |

### 🖥️ Frontend (`Client/`)
| Script | Command | Description |
| --- | --- | --- |
| `dev` | `npm run dev` | 🔥 Start Vite development server |
| `build` | `npm run build` | 🏗️ Type-check (`tsc -b`) and build production bundle |
| `lint` | `npm run lint` | 🧹 Run ESLint across the client codebase |
| `preview` | `npm run preview` | 👀 Preview the production Vite build locally |

---

## ⚖️ License

This project is licensed under the **ISC** License.
