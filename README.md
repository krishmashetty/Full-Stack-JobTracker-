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
- **Production Ready**: Configured with CORS, centralized error handling, input validation, environment templates, and Netlify SPA redirect rules.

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
- Frontend: Netlify
- Backend: Render
- Database: MongoDB Atlas

---

## Folder Structure

```text
fullstackjobtracker/
├── frontend/
│   ├── public/
│   │   ├── _redirects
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
│   └── server.js
├── .gitignore
├── netlify.toml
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
| `password` | `String` | Required, min 6 chars, hashed with `bcryptjs` |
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

## Deployment Guide (Netlify + Render + MongoDB Atlas)

1. **MongoDB Atlas**: Create a free M0 cluster, create a database user, whitelist network access (`0.0.0.0/0` for Render dynamic IPs), and copy the connection URI.
2. **Backend on Render**:
   - Create a **Web Service** pointing to your GitHub repo with Root Directory `backend`.
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables: `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN=7d`, `CLIENT_URL=https://your-site-name.netlify.app`.
3. **Frontend on Netlify**:
   - Connect your GitHub repo in Netlify. Root `netlify.toml` automatically configures `base = "frontend"`, `command = "npm run build"`, and `publish = "dist"`.
   - In Netlify **Site configuration → Environment variables**, add `VITE_API_URL=https://your-backend.onrender.com/api`.
   - Root `netlify.toml` and `frontend/public/_redirects` ensure refreshing protected routes like `/dashboard` works cleanly without 404 errors.

---

## Deployment Links

- **Frontend (Netlify)**: *Not deployed yet — add your Netlify URL after deploying*
- **Backend API (Render)**: *Not deployed yet — add your Render URL after deploying*

---

## Screenshots

*Add screenshots of the Login, Signup, Dashboard, and Add Application pages here after running or deploying the app.*
