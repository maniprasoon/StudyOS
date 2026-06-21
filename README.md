
  # StudyOS - Futuristic Student Web App

A comprehensive, AI-powered student productivity platform that combines intelligent task management, collaborative learning tools, and personalized study planning. StudyOS helps students organize their academic life, track progress, and achieve their learning goals with an intuitive and modern interface.

## 🎯 Project Overview

StudyOS is a full-stack web application designed to revolutionize student productivity. The original design is available at https://www.figma.com/design/TVOzvCZgkdEv1chNocKiUK/Futuristic-Student-Web-A-pp-UI.

### Key Features

- **Smart Dashboard** - Personalized overview of tasks, progress, and upcoming deadlines
- **AI Professor** - AI-powered assistant for quick answers and study guidance
- **Intelligent Calendar** - Smart scheduling with conflict detection and time optimization
- **Study Planner** - Generate customized study plans with AI assistance
- **Task Management** - Create, organize, and track academic tasks with smart prioritization
- **Focus Sessions** - Pomodoro-style focus timer with notifications and achievements
- **Course Library** - Centralized repository for course materials and resources
- **Achievement System** - Gamified rewards and milestone tracking
- **Collaborative Chat** - Real-time messaging with study partners
- **Notifications System** - Smart reminders and notification management
- **User Authentication** - Secure login and profile management

## 🏗️ Architecture

### Frontend
- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + PostCSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React, Material-UI Icons
- **Animations**: Motion library
- **Additional Libraries**: 
  - date-fns (Date manipulation)
  - cmdk (Command palette)
  - Embla Carousel (Image carousel)
  - Canvas Confetti (Celebration effects)

### Backend
- **Framework**: FastAPI (Python)
- **Server**: Uvicorn
- **Database**: SQLAlchemy ORM with SQLite
- **Authentication**: JWT (python-jose)
- **Password Hashing**: bcrypt via passlib
- **Task Scheduling**: APScheduler
- **Email**: aiosmtplib
- **CORS**: Enabled for local development

### Project Structure

```
StudyOS/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── Dashboard.tsx
│   │   │   │   ├── AIProfessorPage.tsx
│   │   │   │   ├── SmartCalendar.tsx
│   │   │   │   ├── GenerateStudyPlan.tsx
│   │   │   │   ├── FocusSessionButton.tsx
│   │   │   │   ├── Library.tsx
│   │   │   │   ├── CollaboratorChat.tsx
│   │   │   │   ├── NotificationsPanel.tsx
│   │   │   │   ├── ProgressTracker.tsx
│   │   │   │   ├── Settings.tsx
│   │   │   │   └── ui/ (shadcn UI components)
│   │   │   └── App.tsx
│   │   ├── styles/
│   │   ├── main.tsx
│   │   └── ...
│   ├── vite.config.ts
│   ├── package.json
│   └── ...
├── backend/
│   ├── main.py (FastAPI app entry point)
│   ├── models.py (Database models)
│   ├── schemas.py (Pydantic schemas)
│   ├── database.py (Database configuration)
│   ├── auth.py (Authentication logic)
│   ├── notifications.py (Notification system)
│   ├── routers/
│   │   ├── auth_router.py
│   │   ├── courses_router.py
│   │   ├── tasks_router.py
│   │   ├── dashboard_router.py
│   │   ├── calendar_router.py
│   │   ├── library_router.py
│   │   ├── ai_router.py
│   │   ├── notifications_router.py
│   │   └── users_router.py
│   └── ...
└── ...
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/pnpm
- Python 3.8+
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd StudyOS
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Install Backend Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

### Running the Application

#### Start the Frontend Development Server
```bash
npm run dev
```
The frontend will be available at `http://localhost:5173`

#### Start the Backend Server
```bash
cd backend
python main.py
```
The backend API will be available at `http://localhost:8000`

API documentation will be available at `http://localhost:8000/docs` (Swagger UI)

### Build for Production

```bash
npm run build
```

This generates optimized production builds in the `dist/` folder.

## 📋 Tech Stack Summary

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| **Backend** | FastAPI, Python, SQLAlchemy |
| **Database** | SQLite |
| **Authentication** | JWT, bcrypt |
| **Styling** | Tailwind CSS, PostCSS |
| **UI Components** | Radix UI, Material-UI |
| **Real-time** | WebSockets ready (future enhancement) |

## 📦 Key Dependencies

### Frontend
- `@radix-ui/*` - Accessible UI component primitives
- `tailwindcss` - Utility-first CSS framework
- `date-fns` - Modern date utility library
- `lucide-react` - Beautiful icon library
- `motion` - Animation library

### Backend
- `fastapi` - Modern API framework
- `sqlalchemy` - ORM for database
- `pydantic` - Data validation
- `apscheduler` - Task scheduling
- `python-jose` - JWT authentication

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS protection
- Input validation with Pydantic
- SQLAlchemy ORM prevents SQL injection

## 📝 Environment Setup

Create a `.env` file in the backend directory:
```
DATABASE_URL=sqlite:///./studyos.db
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## 🤝 Contributing

Contributions are welcome! Please follow the project's coding standards and submit pull requests with clear descriptions.

## 📄 License

See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for attribution details.

## 🔗 Resources

- [Figma Design](https://www.figma.com/design/TVOzvCZgkdEv1chNocKiUK/Futuristic-Student-Web-A-pp-UI)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
  