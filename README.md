# 📝 Todo App - Full Stack Application

A modern, full-stack todo application with separated backend and frontend architecture.

## 🏗️ Architecture

This project follows a **separated architecture** approach for better modularity and scalability:

```
todo-app/
├── backend/          # Node.js + Express API
└── frontend/         # React + Vite SPA
```

### Backend (Node.js + Express)
- **Framework**: Express.js 4.21.2
- **Language**: TypeScript 5.7.3
- **Database**: PostgreSQL (Neon)
- **ORM**: Prisma 6.17.1
- **Security**: Helmet, CORS
- **Logging**: Morgan

### Frontend (React + Vite)
- **Framework**: React 18.3.1
- **Build Tool**: Vite 6.3.7
- **Language**: TypeScript 5.7.3
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI
- **Drag & Drop**: @dnd-kit
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or 22+
- Yarn package manager
- PostgreSQL database (Neon recommended)

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd todo-app
```

2. **Install dependencies**

Backend:
```bash
cd backend
yarn install
```

Frontend:
```bash
cd frontend
yarn install
```

3. **Environment Setup**

Create `.env` files in both backend and frontend directories.

**Backend `.env`:**
```env
PORT=5000
FRONTEND_URL=http://localhost:5173

# Database URLs (from Neon)
POSTGRES_URL="postgresql://..."
POSTGRES_PRISMA_URL="postgresql://..."
POSTGRES_URL_NO_SSL="postgresql://..."
POSTGRES_URL_NON_POOLING="postgresql://..."
POSTGRES_USER="neondb_owner"
POSTGRES_HOST="..."
POSTGRES_PASSWORD="..."
POSTGRES_DATABASE="neondb"
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:5000
```

4. **Database Setup**
```bash
cd backend
npx prisma generate
npx prisma db push
```

### 🏃 Running the Application

**Development Mode:**

Start Backend (Port 5000):
```bash
cd backend
yarn dev
```

Start Frontend (Port 5173):
```bash
cd frontend
yarn dev
```

Then open http://localhost:5173 in your browser.

**Production Build:**

Backend:
```bash
cd backend
yarn build
yarn start
```

Frontend:
```bash
cd frontend
yarn build
yarn preview
```

## 📁 Project Structure

### Backend Structure
```
backend/
├── src/
│   ├── config/          # Configuration files
│   │   └── database.ts  # Prisma client
│   ├── controllers/     # Business logic
│   │   └── task.controller.ts
│   ├── middleware/      # Express middleware
│   │   └── errorHandler.ts
│   ├── models/          # TypeScript types
│   │   └── task.model.ts
│   ├── routes/          # API routes
│   │   └── task.routes.ts
│   └── server.ts        # Express app entry
├── prisma/
│   └── schema.prisma    # Database schema
└── package.json
```

### Frontend Structure
```
frontend/
├── src/
│   ├── components/      # React components
│   │   ├── ui/         # Reusable UI components
│   │   ├── task-card.tsx
│   │   ├── task-dialog.tsx
│   │   ├── task-filters.tsx
│   │   ├── task-list.tsx
│   │   └── task-stats.tsx
│   ├── contexts/        # React contexts
│   │   └── task-context.tsx
│   ├── hooks/           # Custom hooks
│   ├── lib/            # Utilities
│   │   ├── api.ts      # API endpoints
│   │   └── utils.ts    # Helper functions
│   ├── types/          # TypeScript types
│   │   └── task.ts
│   ├── App.tsx         # Main component
│   └── main.tsx        # Entry point
└── package.json
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| POST | `/api/tasks/reorder` | Reorder tasks |

## ✨ Features

- ✅ Create, read, update, delete tasks
- ✅ Drag and drop to reorder tasks
- ✅ Filter tasks by status and priority
- ✅ Search tasks by title
- ✅ Task statistics dashboard
- ✅ Responsive design
- ✅ Dark mode support (via system preference)
- ✅ Real-time updates
- ✅ Type-safe with TypeScript
- ✅ RESTful API design

## 🛠️ Technologies

### Backend
- Express.js - Web framework
- Prisma - Database ORM
- PostgreSQL - Database
- TypeScript - Type safety
- Morgan - HTTP logging
- Helmet - Security headers
- CORS - Cross-origin resource sharing

### Frontend
- React - UI library
- Vite - Build tool
- Tailwind CSS - Styling
- Radix UI - Accessible components
- @dnd-kit - Drag and drop
- Lucide - Icons
- Sonner - Toast notifications

## 🔒 Security

- CORS configured for frontend origin only
- Helmet middleware for security headers
- Environment variables for sensitive data
- Input validation on API endpoints
- SQL injection protection via Prisma

## 📝 License

MIT

## 👨‍💻 Author

Your Name

---

**Happy Coding! 🚀**
