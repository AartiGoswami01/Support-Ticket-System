# 🎫 Support Ticket System

A full-stack MERN Support Ticket System that enables users to create, track, and manage support tickets efficiently. The application includes secure JWT-based authentication, role-based access control, ticket management, messaging, and an analytics dashboard.

---

## 🚀 Features

### 👤 Authentication
- User Registration & Login
- JWT Authentication
- Protected Routes
- Role-Based Access (User/Admin)

### 🎟️ Ticket Management
- Create Support Tickets
- View All Tickets
- View Ticket Details
- Update Ticket Status
- Categorize Tickets
- Priority Management

### 💬 Communication
- Add Messages to Tickets
- Conversation History

### 📊 Analytics Dashboard
- Total Tickets
- Open Tickets
- In Progress Tickets
- Resolved Tickets
- Ticket Category Distribution

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## 📂 Project Structure

```
Support-Ticket-System/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/AartiGoswami01/Support-Ticket-System.git
```

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside the `backend` directory.

```env
PORT=8000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_ORIGIN=http://localhost:5173
```

---

## 📸 Screenshots

Add screenshots of:

- Login Page
- Register Page
- Dashboard
- Ticket Details
- Analytics Dashboard

---

## 🔮 Future Improvements

- Email Notifications
- File Attachments
- Ticket Assignment
- Search & Filtering
- Dark/Light Theme
- Real-time Notifications

---

## 🤝 Contributing

Contributions are welcome!

Feel free to fork the repository, create a feature branch, and submit a pull request.

---

## 👩‍💻 Author

**Aarti Goswami**

GitHub: https://github.com/AartiGoswami01

---

⭐ If you found this project useful, please consider giving it a star!