# 🏥 Hospital Management System (MERN Stack)

A full-stack Hospital Management System that allows patients to book appointments, view doctors, and manage healthcare services online.

This project is built using the **MERN Stack** (MongoDB, Express, React, Node.js).

---

## ✨ Features

### 👨‍⚕️ Patient Side
- View list of doctors
- Book appointment with doctor
- View booked appointments
- Responsive modern UI

### 🧑‍💻 Backend
- REST API built with Express & Node
- MongoDB database integration
- Store doctors and appointments
- CORS enabled for frontend communication

---

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📁 Project Structure

```
Hospital-Management-System/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/zenirathod/Hospital-Management-System.git
cd Hospital-Management-System
```

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
```

Create a **.env** file inside backend folder:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run backend server:

```bash
npm start
```

Backend runs on:
```
http://localhost:5000
```

---

### 3️⃣ Setup Frontend

Open new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:5173
```

---

## 🔗 API Endpoints

### Doctors
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/doctors | Get all doctors |

### Appointments
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/appointments | Book appointment |
| GET | /api/appointments | Get all appointments |

---

## 🚀 Future Improvements

- Admin dashboard
- Authentication (Login/Signup)
- Doctor availability schedule
- Email notifications
- Online payments

---

## 👩‍💻 Author

**Zeni Rathod**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
