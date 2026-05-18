# ZenCourt - Pickleball Court Booking & Game Management System

ZenCourt is a production-ready, full-stack MERN application for booking pickleball courts, joining games based on skill levels, enrolling in coaching clinics, and registering for events in HSR Layout, Bangalore. It features role-based authentication and secure online payments using Razorpay.

## Features
- **User Authentication:** Secure JWT-based signup and login with User/Admin roles.
- **Court Booking:** View available courts and book slots.
- **Game Management:** Join singles or doubles matches based on skill levels.
- **Clinics & Events:** Enroll in pro coaching clinics and local tournaments.
- **User Dashboard:** Manage profile, view bookings, cancel bookings, and complete payments.
- **Admin Panel:** Create and manage courts, games, clinics, and events.
- **Payment Integration:** Secure checkout via Razorpay.

## Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS, Context API, React Router, Axios, Lucide React (Icons).
- **Backend:** Node.js, Express.js, MongoDB, Mongoose.
- **Authentication:** JSON Web Tokens (JWT), bcryptjs.
- **Payment Gateway:** Razorpay.

---

## 🚀 Setup & Installation Guide

### Prerequisites
Make sure you have Node.js and MongoDB installed on your system.

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ZEN.FINAL.PRJCT
```

### 2. Environment Variables Setup
Navigate to the `backend` folder and ensure the `.env` file exists with the following structure:
```env
PORT=5000
MONGO_URI=mongodb+srv://vyshuk806_db_user:<db_password>@cluster0.7jaygrr.mongodb.net/?appName=Cluster0
JWT_SECRET=supersecretjwtkey12345
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```
*Note: Replace `your_razorpay_key_id` and `your_razorpay_key_secret` with actual test keys from the Razorpay Dashboard. Ensure you update the password in `MONGO_URI`.*

### 3. Backend Setup
```bash
cd backend
npm install
```

**Database Seeding:**
To pre-populate the database with an Admin user, sample courts, slots, and games, run:
```bash
node seeder.js
```
*(Admin Credentials -> Email: admin@zencourt.com | Password: password123)*

**Start the Backend Server:**
```bash
npm run dev
# OR
node server.js
```
*The backend will run on http://localhost:5000*

### 4. Frontend Setup
Open a new terminal window:
```bash
cd frontend
npm install
```

**Start the Frontend Server:**
```bash
npm run dev
```
*The frontend will run on http://localhost:5173*

---

## 💳 Razorpay Setup
1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/).
2. Sign up / Log in and enable **Test Mode**.
3. Go to Settings -> API Keys -> Generate Key.
4. Copy the `Key Id` and `Key Secret`.
5. Paste them into the backend `.env` file.
6. Open `frontend/src/pages/Dashboard.jsx` and replace `rzp_test_your_key_id` in the `options` object with your actual `Key Id`.

## 🗄️ Folder Structure
```
ZEN.FINAL.PRJCT/
│
├── backend/
│   ├── config/          # DB connection
│   ├── controllers/     # Route logic
│   ├── middleware/      # JWT & Admin checks
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── server.js        # Entry point
│   ├── seeder.js        # Data population script
│   └── .env             # Environment variables
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/  # Reusable UI elements (Navbar, etc.)
    │   ├── context/     # AuthContext API
    │   ├── pages/       # Home, Login, Dashboard, AdminPanel, etc.
    │   ├── App.jsx      # Routing
    │   ├── main.jsx     # React root
    │   └── index.css    # Tailwind & global styles
    ├── tailwind.config.js
    └── vite.config.js
```

## 🧑‍💻 Contributing
Feel free to open issues or submit pull requests for any features or bug fixes.
