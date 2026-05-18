import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BookCourt from './pages/BookCourt';
import JoinGame from './pages/JoinGame';
import Clinics from './pages/Clinics';
import Events from './pages/Events';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import ProfileSetup from './pages/ProfileSetup';
import Cart from './components/Cart';
import BookingHistory from './pages/BookingHistory';
import Tournaments from './pages/Tournaments';
import Ranking from './pages/Ranking';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-brand-dark transition-colors duration-300">
      <Navbar />
      <main className="grow container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/book-court" element={<BookCourt />} />
          <Route path="/join-game" element={<JoinGame />} />
          <Route path="/clinics" element={<Clinics />} />
          <Route path="/events" element={<Events />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/rankings" element={<Ranking />} />
          <Route path="/cart" element={<Cart />} />
          
          <Route path="/profile-setup" element={user ? <ProfileSetup /> : <Navigate to="/login" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/my-bookings" element={user ? <BookingHistory /> : <Navigate to="/login" />} />
          <Route path="/admin" element={user && user.role === 'admin' ? <AdminPanel /> : <Navigate to="/" />} />
        </Routes>
      </main>
      <footer className="bg-brand-dark text-white py-6 text-center">
        <p>&copy; 2026 ZenCourt HSR Layout. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
