# CareerTrack — Full-Stack Job Tracker Web Application

CareerTrack is a modern, responsive MERN-stack SaaS web application that helps job seekers organize and track their job applications, interview stages, offers, and notes in one secure dashboard.

---

## Features

- **Secure Authentication**: User registration and login with `bcryptjs` password hashing and JSON Web Token (JWT) session management.
- **Private User Data**: Strict ownership checks on every API endpoint so users can only view, edit, and delete their own job applications.
- **SaaS Analytics Dashboard**: Live summary cards (Total Applications, Applied, Interviews, Selected, Rejected, Offers Received) computed directly from MongoDB records.
- **Search, Filter & Sort**: Search applications by company name, filter by status, and sort by applied date (newest or oldest).
- **Full Application CRUD**: Add, view detailed modal, edit, and delete job applications with confirmation dialogs.
- **Responsive Design**: Dark navy and white SaaS interface with a desktop sidebar, mobile navigation drawer, desktop data table, and mobile card layout.
- **Production Ready**: Configured with CORS, centralized error handling, input validation, environment templates, and Railway service configurations.

---

## Technologies Used

**Frontend**
- React.js (Vite)
- React Router DOM
- Axios
- React Context API
- Lucide React Icons
- CSS3 (Responsive Grid & Flexbox)

**Backend**
- Node.js
- Express.js
- JSON Web Tokens (`jsonwebtoken`)
- `bcryptjs`
- `cors` & `dotenv`

**Database**
- MongoDB
- Mongoose ODM

**Deployment Targets**
- Frontend: Railway
- Backend: Railway
- Database: MongoDB Atlas

---

## Folder Structure

```text
fullstackjobtracker/
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── assets/images/
│   │   │   └── logo-mark.svg
│   │   ├── components/
│   │   │   ├── ApplicationCard.jsx
│   │   │   ├── ApplicationForm.jsx
│   │   │   ├── Loading.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatusBadge.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useAuth.js
│   │   ├── pages/
│   │   │   ├── AddApplication.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EditApplication.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── applicationService.js
│   │   │   └── authService.js
│   │   ├── utils/
│   │   │   └── validators.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── railway.toml
│   └── vite.config.js
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── applicationController.js
│   │   └── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   └── validateMiddleware.js
│   ├── models/
│   │   ├── Application.js
│   │   └── User.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   └── authRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── railway.toml
│   └── server.js
├── images/
│   ├── addjob.png
│   ├── dashboard.png
│   ├── login.png
│   └── signup.png
├── .gitignore
└── README.md
```

---

## Installation & Local Setup

### Prerequisites
- Node.js (v18+ recommended)
- npm
- A MongoDB Atlas cluster (or local MongoDB instance)

### 1. Clone the Repository
```bash
git clone <your-github-repo-url>
cd fullstackjobtracker
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` using `backend/.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a second terminal:
```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` using `frontend/.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the Vite development server:
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Environment Variables Reference

### Backend (`backend/.env`)
| Variable | Description | Example |
|---|---|---|
| `PORT` | Express server port | `5000` |
| `NODE_ENV` | Runtime mode (`development` / `production`) | `development` |
| `MONGO_URI` | MongoDB connection URI | `mongodb+srv://...` |
| `JWT_SECRET` | Secret key for signing JWTs | `random_64_char_hex` |
| `JWT_EXPIRES_IN` | Token validity duration | `7d` |
| `CLIENT_URL` | Comma-separated allowed CORS origins | `http://localhost:5173` |

### Frontend (`frontend/.env`)
| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Base URL for backend REST API | `http://localhost:5000/api` |

---

## API Endpoint Documentation

### Authentication (`/api/auth`)
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | Public | Register a new user and return JWT |
| `POST` | `/api/auth/login` | Public | Authenticate credentials and return JWT |
| `GET` | `/api/auth/me` | Private | Get logged-in user profile |

### Job Applications (`/api/applications`)
All endpoints below require `Authorization: Bearer <token>`.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/applications` | Private | List user applications (supports `search`, `status`, `sort` query params) and status summary |
| `GET` | `/api/applications/:id` | Private | Get a single application by ID (owner only) |
| `POST` | `/api/applications` | Private | Create a new job application |
| `PUT` | `/api/applications/:id` | Private | Update an existing job application (owner only) |
| `DELETE` | `/api/applications/:id` | Private | Delete a job application (owner only) |

### Health Check
| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Verify backend API availability |

---

## Database Structure

### `User` Collection
| Field | Type | Constraints |
|---|---|---|
| `name` | `String` | Required, 2–60 chars |
| `email` | `String` | Required, unique, lowercase |
| `password` | `String` | Required, min 8 chars (uppercase, lowercase, number, symbol), hashed with `bcryptjs` |
| `createdAt` / `updatedAt` | `Date` | Managed automatically |

### `Application` Collection
| Field | Type | Constraints |
|---|---|---|
| `user` | `ObjectId` | Ref `User`, required, indexed |
| `company` | `String` | Required, max 100 chars |
| `role` | `String` | Required, max 100 chars |
| `description` | `String` | Optional, max 2000 chars |
| `status` | `String` | Enum: `Applied`, `Interview`, `Selected`, `Rejected`, `Offer Received` |
| `appliedDate` | `Date` | Required, defaults to current date |
| `location` | `String` | Optional, max 100 chars |
| `jobType` | `String` | Optional (`Full-time`, `Part-time`, `Internship`, `Contract`, `Remote`, `Hybrid`) |
| `salary` | `String` | Optional, max 60 chars |
| `notes` | `String` | Optional, max 2000 chars |
| `jobUrl` | `String` | Optional HTTP/HTTPS URL |
| `createdAt` / `updatedAt` | `Date` | Managed automatically |

---

## Deployment Guide (Railway + MongoDB Atlas)

Deploy both the backend and frontend as two separate services inside one Railway project:

1. **MongoDB Atlas**: Create a free M0 cluster, create a database user, whitelist network access (`0.0.0.0/0` for Railway cloud IPs), and copy the connection URI.
2. **Backend Service on Railway**:
   - In Railway, click **New Project → Deploy from GitHub repo** and select your repository.
   - Open service **Settings → Root Directory** and set it to `backend`.
   - `backend/railway.toml` configures `npm ci`, `npm start`, and `/api/health` checks automatically.
   - Add environment variables: `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, and `CLIENT_URL` (set after deploying the frontend service).
   - Under **Settings → Networking → Public Networking**, click **Generate Domain** (e.g., `https://your-backend.up.railway.app`).
3. **Frontend Service on Railway**:
   - In the same Railway project, click **+ New → GitHub Repo** and select the same repository.
   - Open service **Settings → Root Directory** and set it to `frontend`.
   - `frontend/railway.toml` runs `npm ci && npm run build` and serves `dist/` using `npx serve -s dist -l $PORT` (with `-s` enabled so refreshing protected routes like `/dashboard` works cleanly).
   - Add environment variable: `VITE_API_URL=https://your-backend.up.railway.app/api`.
   - Generate a public domain under **Settings → Networking → Public Networking** (e.g., `https://your-frontend.up.railway.app`).
4. **Update CORS**: Copy the frontend Railway URL into `CLIENT_URL` on the backend Railway service (`https://your-frontend.up.railway.app`, no trailing slash).

---

## Deployment Links

- **Frontend (Railway)**: [https://job-tracker-frontend-production.up.railway.app/login](https://job-tracker-frontend-production.up.railway.app/login)
- **Backend API (Railway)**: [https://job-tracker-backend-production-f1959f45.up.railway.app/](https://job-tracker-backend-production-f1959f45.up.railway.app/)
- **API Health Check**: [https://job-tracker-backend-production-f1959f45.up.railway.app/api/health](https://job-tracker-backend-production-f1959f45.up.railway.app/api/health)

---

## Screenshots

### 1. Login Page
*Sign-in screen with email and password validation.*

![CareerTrack Login Page](images/login.png)

### 2. Signup Page
*Account registration with a real-time 8-character alphanumeric and symbol password checklist.*

![CareerTrack Signup Page](images/signup.png)

### 3. Dashboard Overview
*Summary KPI cards, pipeline distribution bar, search/status/date controls, and Table/Board view switcher.*

![CareerTrack Dashboard Overview](images/dashboard.png)

### 4. Add Job Application
*Application form for capturing company, role, status, applied date, location, salary, job URL, and notes.*

![CareerTrack Add Job Application Form](images/addjob.png)
