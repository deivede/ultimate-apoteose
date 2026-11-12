# Fullstack Application Boilerplate (React + Flask)

A clean, modern, production-ready starter template featuring **React 19 (Vite)** on the frontend and **Python Flask** with **SQLAlchemy (SQLite)** on the backend.

All legacy business models, past schemas, and old calculations have been erased, providing a fresh canvas for your new project and game logic.

---

## 📁 Project Structure

```text
├── backend/
│   ├── app.py              # Application factory, REST API routes (/api/health, /api/items)
│   ├── config.py           # Configuration management (DB URI, secret keys)
│   ├── models.py           # SQLAlchemy database models (Item)
│   ├── requirements.txt    # Python dependencies
│   └── app.db              # SQLite database (auto-created on startup)
│
├── frontend/
│   ├── src/
│   │   ├── assets/         # SVG icons and visual assets
│   │   ├── App.jsx         # Main dashboard with live API health and Item Manager
│   │   ├── App.css         # Component styling and modern design system
│   │   ├── index.css       # Global styles and design tokens
│   │   └── main.jsx        # React root entrypoint
│   ├── index.html          # HTML template
│   ├── vite.config.js      # Vite configuration with /api proxy to Flask (port 5000)
│   └── package.json        # Frontend scripts and dependencies
│
├── .gitignore              # Configured for Python, Node, DB, and OS files
└── README.md
```

---

## 🚀 Quick Start Guide

### 1. Run the Backend (Flask API)

From the project root:

```bash
# Using the existing virtual environment:
.\venv\Scripts\python.exe backend/app.py
```

Or activate the virtual environment and run:

```bash
cd backend
python app.py
```

The Flask API will start at: **`http://localhost:5000`**
- Health Check: `GET http://localhost:5000/api/health`
- List Items: `GET http://localhost:5000/api/items`
- Create Item: `POST http://localhost:5000/api/items`
- Delete Item: `DELETE http://localhost:5000/api/items/<id>`

The SQLite database (`app.db`) is automatically initialized and seeded with sample data on first run.

---

### 2. Run the Frontend (React + Vite)

From the `frontend` directory:

```bash
cd frontend
bun run dev
```

The Vite development server will start at: **`http://localhost:5173`**
- Automatic proxying to the backend API (`/api` -> `http://localhost:5000`)
- Hot Module Replacement (HMR) enabled

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 8, Bun
- **Backend**: Python 3.11, Flask 3.1, Flask-CORS
- **Database**: SQLite with Flask-SQLAlchemy 3.1 (ORM)
