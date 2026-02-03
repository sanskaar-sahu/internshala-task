# 📝 Notes App – Full Stack (MERN)

A full-stack Notes / Todo application built with **React + Node.js + MongoDB**, featuring **secure authentication**, **Apple-style UI**, and **CRUD operations** for notes.

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS (Apple / iOS styled UI)
- React Router
- Axios
- Material UI (Buttons & Icons)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication (httpOnly cookies)
- bcrypt (password hashing)
- CORS

### Tools
- Postman (API testing)
- Nodemon
- GitHub

---

## 📂 Project Structure
root/
├── client/ # React frontend
├── server/ # Node.js backend
├── README.md


---

## ⚙️ Environment Variables

### Backend (`server/.env`)
```env
PORT=5000
MONGO_URI=mongodb-uri
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
### Frontend ('client.env')
VITE_API_URL=http://localhost:5000/api/v1
```
## 🧑‍💻 Setup Steps

### 1️⃣ Clone Repository
```bash
git clone https://github.com/your-username/notes-app.git
cd task-internshala
cd server
npm install
npm run dev

Backend runs on ->  http://localhost:5000

###Frontend setup
cd client
npm install
npm run dev

frontend_url = http://localhost:5173
```

## 🔐 Authentication Flow

- Signup / Signin using email & password
- Passwords hashed using **bcrypt**
- JWT stored in **httpOnly cookies**
- Protected routes via authentication middleware
- No tokens stored in `localStorage` (secure by design)

---

## 📝 Notes Features

- Add note
- View all notes (card layout)
- Preview mode (title + first 30–50 words)
- Click note → detailed view
- Update note
- Delete note
- User-specific notes only

---

## 🧪 Demo Credentials (Optional)

You can create users manually via signup, or use the following demo credentials:
Email: demo1@test.com
Password: password123
-----------------------------------------------
Email: demo2@test.com
Password: password123
----------------------------------------------
## 🔗 Important API Routes

### Auth
POST /api/user/signup
POST /api/user/signin
GET /api/auth/me
POST /api/auth/logout
---

### Profile
PUT /api/v1/user/me
GET /api/v1/user/me

---

### Notes
GET /api/v1/notes
POST /api/v1/notes
PUT /api/v1/notes/:id
DELETE /api/v1/notes/:id



