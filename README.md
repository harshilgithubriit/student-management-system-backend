# Student Management System – Backend

A backend-based Student Management System built using Node.js, Express.js, MongoDB, and JWT authentication.
This project focuses on secure authentication, protected APIs, and clean backend architecture.

---

## 🚀 Features

### 🔐 Authentication
- User signup and login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes using middleware

### 👤 User Module
- Fetch logged-in user details using a protected route
- Role field support (Student / Admin ready)

### 🗂️ Clean Backend Architecture
- MVC-based folder structure
- Separate routes, controllers, models, and middleware

---

## 🛠️ Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Token)
- bcrypt
- dotenv
- Postman (API testing)

---

## 📁 Project Structure

NewBackend/
│
├── controller/
│ └── user.js
│
├── database/
│ └── database.js
│
├── Middleware/
│ └── authentication.js
│
├── models/
│ ├── User.js
│ ├── Course.js
│ └── Attendance.js
│
├── routes/
│ ├── auth.route.js
│ ├── user.route.js
│ └── course.route.js
│
├── .env
├── index.js
├── package.json
└── README.md

---

## 🔐 Authentication Flow

1. User signs up using `/api/auth/signup`
2. Password is hashed using bcrypt
3. User logs in using `/api/auth/login`
4. Server returns a JWT token
5. Token is sent in request headers for protected routes

**Header format:**
Authorization: Bearer <JWT_TOKEN>


---

## 🔒 Protected Route Example



GET /api/users/me


Returns the logged-in user's safe details after JWT verification.

---

## ⚙️ Environment Variables

Create a `.env` file:
PORT=5000
MONGO_URI=mongodb://localhost:27017/harshil_student_management
JWT_SECRET=your_secret_key


---

## ▶️ Run the Project

```bash
cd NewBackend
npm install
npm start


Server runs at:

http://localhost:5000

🧪 API Testing

All APIs were tested using Postman.

👤 Author

Harshil Mishra

This project was implemented as part of backend development learning.
