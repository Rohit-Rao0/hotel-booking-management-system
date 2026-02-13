# 🏨 Hotel Booking & Management System

A full-stack MERN application that allows customers to browse hotels, book rooms, and manage bookings, while administrators manage hotels, users, bookings, and blogs through role-based dashboards.

This project demonstrates secure authentication, RESTful API architecture, and scalable frontend routing design.

---

## 🚀 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

---

## 📦 Setup Instructions

### 1️⃣ Clone Repository
```
git clone https://github.com/YOUR_USERNAME/hotel-booking-management-system.git
cd hotel-booking-management-system
```

### 2️⃣ Backend Setup
```
cd backend
npm install
npm start
```

Create `.env` file inside backend folder:
```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

### 3️⃣ Frontend Setup
```
cd frontend
npm install
npm run dev
```

Open in browser:
```
http://localhost:5173
```

---

## 📁 Folder Structure Explanation
```
backend
 ├── models        → Database schemas
 ├── controllers   → Business logic
 ├── routes        → API endpoints
 ├── middleware    → Authentication & role authorization
 └── config        → Database connection

frontend
 ├── pages         → Public pages (Home, Blogs, Hotels, Contact)
 ├── dashboards    → Role-based dashboards
 ├── components    → Reusable UI components
 ├── routes        → Protected route handling
 └── layout        → Header & Footer
```

---

## 🔐 Role-Based Flow Explanation

### Super Admin
- Access admin dashboard
- Manage hotels (Add / Edit / Delete)
- Manage bookings
- Manage users
- Manage blogs

### Employees (Manager, Receptionist, Waiter, Cook)
- Access employee dashboard
- View greeting based on time of day

### Normal User
- Browse hotels
- Book rooms
- Cancel bookings
- View booking history
- Access user dashboard

### Public Visitors
- View hotels
- Read blogs
- Access informational pages

Authentication uses JWT tokens. Middleware verifies the token and role before granting access to protected routes.

---

## 📊 Controllers Implemented
- authController
- userController
- hotelController
- bookingController
- blogController
- dashboardController

---



## 👨‍💻 Author
Rohit Rao
