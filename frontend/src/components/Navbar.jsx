import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { Trophy, LogOut, User, ShoppingBag, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartItems } = useCart();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-brand-dark">
            <Trophy className="text-brand-green" />
            Zen<span className="text-brand-green">Court</span>
          </Link>

          <div className="hidden md:flex space-x-8">
            <Link to="/book-court" className="text-gray-600 hover:text-brand-green font-medium transition-colors">Book Court</Link>
            <Link to="/join-game" className="text-gray-600 hover:text-brand-green font-medium transition-colors">Join Game</Link>
            <Link to="/tournaments" className="text-gray-600 hover:text-brand-green font-medium transition-colors">Tournaments</Link>
            <Link to="/rankings" className="text-gray-600 hover:text-brand-green font-medium transition-colors">Rankings</Link>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-brand-green transition-all"
            >
              {isDarkMode ? <Sun size={24} /> : <Moon size={24} />}
            </button>
            <Link to="/cart" className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-brand-green transition-all group">
              <ShoppingBag size={24} />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full group-hover:scale-110 transition-transform">
                  {cartItems.length}
                </span>
              )}
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className="flex items-center gap-2 text-gray-700 hover:text-brand-green">
                  <User size={20} />
                  <span className="font-medium">{user.name}</span>
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-sm font-bold text-white bg-gray-800 px-3 py-1 rounded">Admin</Link>
                )}
                <button onClick={handleLogout} className="text-red-500 hover:text-red-700 flex items-center gap-1">
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-primary px-8">Login / Join</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
