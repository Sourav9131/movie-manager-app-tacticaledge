

# Movie Manager App — Fullstack (Backend + Frontend)

**Movie Manager App** is a full-stack web application for browsing, managing, and adding movies. The project uses a **NestJS backend** with JWT authentication and MongoDB, and a **React frontend** for a responsive, interactive interface.

This repo contains **both backend and frontend** code in separate folders:

* `/backend` — NestJS backend API
* `/frontend` — React frontend (Create React App)

---

## 🛠 Prerequisites

* Node.js v16+ and npm
* MongoDB (local or Atlas)

Clone the repository:

```bash
git clone https://github.com/Sourav9131/movie-manager-app-tacticaledge.git
cd movie-manager-app-tacticaledge
```

---

## 🔹 Backend (NestJS)

Folder: `backend`

### Features

* RESTful API for movie management (`GET` and `POST`)
* JWT-based authentication
* MongoDB integration
* File uploads
* Swagger API documentation

### Install and Run

```bash
cd backend
npm install
# Development mode (watch)
npm run start:dev
# Production build
npm run build
npm run start:prod
```

* Swagger docs (if running locally): `http://localhost:<PORT>/docs`
* Available scripts: `start`, `start:dev`, `build`, `test`, `lint`

---

## 🔹 Frontend (React)

Folder: `frontend`

### Features

* React app using **Create React App**
* Fetches data from the backend API
* Responsive UI for listing and adding movies
* Handles loading and error states

### Install and Run

```bash
cd frontend
npm install
npm start
# Build for production
npm run build
```

### Environment Variables

Create a `.env` file in the `frontend` folder:

```env
REACT_APP_LOCAL_API=http://localhost:8000
```

* Dev server runs at `http://localhost:3000` by default

---

## ⚡ Running the App Locally

1. Start MongoDB (local or set `MONGODB_URI` for Atlas).
2. Start the backend:

```bash
cd backend
npm install
npm run start:dev
```

3. Start the frontend:

```bash
cd frontend
npm install
npm start
```

Visit `http://localhost:3000` in your browser to view the app.

---
## live URL

`https://tacticaledgeai-fullstack-assignment.vercel.app/`
---

## 📁 Source Code

* Backend: `backend/src`
* Frontend: `frontend/src`

---

