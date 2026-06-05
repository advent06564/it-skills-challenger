# IT Skills Challenger

> *Level up your IT expertise through real-world scenario challenges.*

A full-stack MERN application that gamifies IT skills assessment. Users register, receive randomized IT scenarios across multiple categories and difficulty levels, submit answers, and earn XP and badges as they progress.

## 🎯 Features

- **Scenario-Based Challenges** — Realistic IT troubleshooting scenarios across networking, cybersecurity, systems administration, and more
- **Progressive Difficulty** — Scenarios scale from beginner to expert
- **XP & Badges** — Earn experience points and unlock achievement badges
- **JWT Authentication** — Secure user registration and login with bcrypt password hashing
- **RESTful API** — Clean Express.js backend with MongoDB for persistent storage
- **React Frontend** — Modern, responsive UI built with Vite + React

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend** | React (Vite), CSS3 |
| **Backend** | Node.js, Express 5 |
| **Database** | MongoDB, Mongoose ODM |
| **Auth** | JWT, bcryptjs |
| **Desktop** | Electron (optional client wrapper) |

## 📁 Project Structure

```text
it-skills-challenger/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── App.jsx          # Root component
│   │   └── main.jsx         # Entry point
│   └── public/
├── server/                  # Express API backend
│   ├── models/
│   │   ├── Scenario.js      # Challenge scenario schema
│   │   └── User.js          # User profile + XP schema
│   ├── routes/
│   │   ├── scenarios.js     # GET random / POST submit
│   │   └── users.js         # Register / Login
│   ├── seed.js              # Database seeder
│   ├── index.js             # Server entry point
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **MongoDB** running locally or a MongoDB Atlas connection string
- **npm** (included with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/advent06564/it-skills-challenger.git
cd it-skills-challenger

# ── Backend ──
cd server
npm install

# Create a .env file with your MongoDB URI
echo "MONGODB_URI=mongodb://localhost:27017/it-skills-challenger" > .env
echo "JWT_SECRET=your-secret-key" >> .env

# Seed the database with sample scenarios
npm run seed

# Start the API server
npm run dev
```

### Running the Frontend

```bash
# In a separate terminal
cd client
npm install
npm run dev
```

The app will be available at `http://localhost:5173` (frontend) and `http://localhost:5000` (API).

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/users/register` | Register a new user |
| `POST` | `/api/users/login` | Authenticate and receive JWT |
| `GET` | `/api/scenario/random` | Fetch a random challenge |
| `POST` | `/api/scenario/submit` | Submit an answer and get feedback |

### Example: Submit an Answer

```json
POST /api/scenario/submit
{
  "scenarioId": "net-001",
  "selectedOptionId": "opt_c"
}

Response:
{
  "isCorrect": true,
  "explanation": "The correct subnet mask for a /24 network is 255.255.255.0..."
}
```

## 🎮 How It Works

1. **Register** — Create an account with username, email, and password
2. **Challenge** — Receive a random IT scenario with multiple-choice options
3. **Answer** — Select your response and submit for immediate feedback
4. **Learn** — Read the detailed explanation for each scenario
5. **Progress** — Earn XP, improve accuracy stats, and collect badges

---

*Built for educational and portfolio purposes.*
