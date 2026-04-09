# School Management Mini System

A simple full-stack web application designed for beginner-to-intermediate developers to learn how to manage basic school operations like adding students and assigning tasks using the MERN stack.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT Auth

## Features
- **Admin authentication**
- **Student Management:** Add, edit, delete, view directory.
- **Task Management:** Assign homework to students, track pending and completed assignments.
- **Beautiful UI:** Responsive Tailwind CSS premium design.

## Prerequisites
- Node.js (v16 or higher recommended)
- MongoDB installed locally, or a remote MongoDB URI.

## Installation & Setup

### 1. Backend Setup
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. (Optional) Depending on how you connect to MongoDB, edit `backend/config/db.js` or create a `.env` file with your `MONGO_URI`. By default, it looks for `mongodb://localhost:27017/school_management`.
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   > The server will start on port 5000. On the first run, a default admin account will automatically be created.
   > **Default Admin Credentials:**
   > Username: `admin`
   > Password: `admin123`

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

### 3. Usage
1. Open your browser and go to the link provided by Vite (usually `http://localhost:5173/`).
2. Log in with the default admin credentials.
3. Start managing students and assigning tasks!

## Folder Structure Notes
The code is split cleanly between `frontend` and `backend`:
- `frontend/src/pages/` - Individual screens (Login, Students, Tasks, Dashboard).
- `backend/controllers/` - Node.js Express logic.
- `backend/models/` - Mongoose schemas (MongoDB).
- `backend/routes/` - API endpoints layout.
