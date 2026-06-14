# IT Skills Challenger

[![CI](https://github.com/advent06564/it-skills-challenger/actions/workflows/ci.yml/badge.svg)](https://github.com/advent06564/it-skills-challenger/actions/workflows/ci.yml)

An interactive IT skills assessment platform with **two implementations**: a standalone single-page app for quick challenges, and a full-stack web application with user accounts, scenario-based learning, and progress tracking.

## 🎯 Overview

IT Skills Challenger helps IT professionals prepare for interviews, certifications, and daily work through adaptive quizzes spanning 8 technical domains. Choose between a fast-paced interview drill or a deep-learning mode with detailed explanations for every answer.

### Two Implementations

| | Standalone App | Full-Stack Platform |
|---|---|---|
| **Entry point** | `it_skill_challenger.html` | Client + Server |
| **Architecture** | Single-page HTML/CSS/JS | React (Vite) + Express + MongoDB |
| **Auth** | None (instant play) | JWT-based registration & login |
| **Use case** | Quick practice, sharing | Full platform with accounts |

---

## 🕹️ Standalone Challenge App

Open [`it_skill_challenger.html`](it_skill_challenger.html) in any browser — no install, no server, no dependencies.

### Features

- **8 IT domains:** Networking, Cybersecurity, Cloud & DevOps, Databases, Programming, Systems Admin, AI & ML, Help Desk
- **3 difficulty levels:** Beginner → Intermediate → Advanced
- **2 learning modes:**
  - 🎤 **Interview Drill** — fast-paced Q&A, explanations only on wrong answers
  - 📖 **Deep Learn** — every answer includes a plain-English breakdown with real-world examples
- **40+ hand-crafted questions** with explanations and concrete examples
- **Streak tracking** — builds motivation with real-time feedback
- **Post-challenge analytics** — identifies weak areas to focus on
- **AI deep dives** — "Dig deeper" uses Claude API for on-demand expanded explanations *(requires Anthropic API key — see note below)*
- **Clean design system** — custom CSS with badges, progress bars, and responsive score grids

### Design Highlights

- Step-by-step setup flow (topic selection → mode → difficulty)
- Color-coded difficulty badges (green/yellow/red)
- Immediate visual feedback on answers (correct/wrong/reveal)
- Score breakdown with best streak and topic-specific weakness analysis
- Responsive layout works on desktop and mobile

---

## ⚙️ Full-Stack Platform

A complete client/server application for scenario-based IT skill challenges with user accounts.

### Architecture

```
it-skills-challenger/
├── client/                    # React frontend (Vite)
│   └── src/
│       ├── App.jsx            # Main challenge UI component
│       ├── App.css            # Application styles
│       ├── main.jsx           # React entry point
│       └── index.css          # Global styles
├── server/                    # Express backend
│   ├── index.js               # Server entry point & middleware
│   ├── seed.js                # Database seeder with sample scenarios
│   ├── models/
│   │   ├── Scenario.js        # Mongoose schema for challenges
│   │   └── User.js            # User model with XP & stats
│   └── routes/
│       ├── scenarios.js       # GET random, POST submit answer
│       └── users.js           # Register & login with JWT
└── it_skill_challenger.html   # Standalone app (no server needed)
```

### Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite 6, Axios |
| **Backend** | Express 5, Node.js |
| **Database** | MongoDB (Mongoose 9) |
| **Auth** | bcryptjs, JSON Web Tokens (JWT) |
| **Dev tools** | Nodemon (hot reload) |

### API Endpoints

| Method | Route | Description |
|---|---|---|
| `GET` | `/api/scenario/random` | Fetch a random challenge (correct answer hidden) |
| `POST` | `/api/scenario/submit` | Submit answer → get feedback & explanation |
| `POST` | `/api/users/register` | Create account (username, email, password) |
| `POST` | `/api/users/login` | Authenticate → receive JWT token |

### Data Models

**Scenario** — `scenarioId`, `difficulty`, `category`, `scenario.title`, `scenario.description`, `scenario.environment_data` (Map), `question`, `options[]`, `correct_option_id`, `explanation`

**User** — `username`, `email`, `password` (hashed), `xp`, `stats.scenariosSolved`, `stats.accuracy`, `badges[]`

### Database Schema (MongoDB)

Scenarios model real IT troubleshooting situations with environment data (config snippets, log files, error output). Users track XP, accuracy, and earn badges.

### Seed Data

Two sample scenarios included:

1. **VLAN Mismatch on Trunk Link** (Networking, Intermediate) — diagnose native VLAN mismatch from switch configs
2. **Suspicious Login Pattern** (Security, Beginner) — identify brute force attack from auth logs

---

## 🚀 Getting Started

### Standalone App (Zero Setup)

```bash
# Just open in any browser
open it_skill_challenger.html
```

> **Note:** The "Dig Deeper" AI feature requires an Anthropic API key. Add your key as an `x-api-key` header in the `callClaude()` function within the HTML file, or simply use the app without it — all 40+ questions include built-in explanations.

### Full-Stack Platform

### Full-Stack Platform

#### Prerequisites
- **Node.js** (v18+)
- **MongoDB** (local or Atlas)

#### Clone & Setup

```bash
git clone https://github.com/advent06564/it-skills-challenger.git
cd it-skills-challenger
```

#### Server Setup

```bash
cd server
npm install
cp .env.example .env          # Add your MONGODB_URI and JWT_SECRET
npm run seed                   # Populate database with sample scenarios
npm run dev                    # Start with hot reload on port 5000
```

#### Client Setup

```bash
cd client
npm install
npm run dev                    # Vite dev server
```

---

## 🔮 Roadmap

- [ ] Score persistence & leaderboards
- [ ] Timed challenge mode
- [ ] Custom scenario builder UI
- [ ] More categories: Hardware, Virtualization, Scripting
- [ ] Dark mode

---

## 📄 License

MIT
