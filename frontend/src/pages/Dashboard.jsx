import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  User, 
  Calendar, 
  Trophy, 
  CreditCard, 
  History, 
  ChevronRight, 
  TrendingUp, 
  Zap,
  Target
} from 'lucide-react';

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [joinedGames, setJoinedGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const { cartItems } = useCart();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [bookingsRes, gamesRes] = await Promise.all([
          api.get('/api/bookings/my-bookings'),
          api.get('/api/games')
        ]);
        setBookings(bookingsRes.data.slice(0, 3));
        const myGames = gamesRes.data.filter(game => 
          game.players.some(p => p.user === user._id || (p.user && p.user._id === user._id))
        );
        setJoinedGames(myGames);
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchDashboardData();
  }, [user]);

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-brand-dark text-white p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-2">
            Hey, <span className="text-brand-primary">{user.name.split(' ')[0]}!</span>
          </h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Ready for your next match?</p>
        </div>
        <div className="flex gap-4 relative z-10">
          <Link to="/book-court" className="bg-brand-primary text-brand-dark px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all shadow-xl shadow-emerald-500/20">
            Book Slot
          </Link>
          <Link to="/join-game" className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-2xl font-black hover:bg-white/20 transition-all border border-white/10">
            Join Game
          </Link>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
          <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Target size={24} />
          </div>
          <span className="block text-3xl font-black text-brand-dark">12</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Matches Played</span>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
          <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Trophy size={24} />
          </div>
          <span className="block text-3xl font-black text-brand-dark">8</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Wins (75%)</span>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <TrendingUp size={24} />
          </div>
          <span className="block text-3xl font-black text-brand-dark">Pro</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Skill Level</span>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
          <div className="w-12 h-12 bg-purple-50 text-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Zap size={24} />
          </div>
          <span className="block text-3xl font-black text-brand-dark">1,240</span>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Zen Points</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Bookings & Registered Matches */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Recent Bookings */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-black text-brand-dark dark:text-white flex items-center gap-2">
                <History className="text-brand-primary" />
                Recent Bookings
              </h2>
              <Link to="/my-bookings" className="text-brand-primary font-bold text-sm flex items-center hover:underline">
                View All <ChevronRight size={16} />
              </Link>
            </div>

            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 text-center space-y-4">
                  <Calendar className="mx-auto text-gray-200 dark:text-gray-700" size={48} />
                  <p className="text-gray-400 font-medium">No recent bookings found.</p>
                </div>
              ) : (
                bookings.map(booking => (
                  <div key={booking._id} className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center justify-between group hover:border-brand-primary transition-all">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center text-brand-dark dark:text-white font-black text-lg">
                        {new Date(booking.slot?.startTime).getDate()}
                      </div>
                      <div>
                        <h4 className="font-black text-brand-dark dark:text-white">{booking.court?.name || 'Pickleball Court'}</h4>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {new Date(booking.slot?.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • HSR Layout
                        </p>
                      </div>
                    </div>
                    <div className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                      booking.paymentStatus === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                    }`}>
                      {booking.paymentStatus}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Registered Matches */}
          <div className="space-y-6">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-2xl font-black text-brand-dark dark:text-white flex items-center gap-2">
                <Trophy className="text-brand-primary" />
                Registered Matches
              </h2>
              <Link to="/join-game" className="text-brand-primary font-bold text-sm flex items-center hover:underline">
                Browse Matches <ChevronRight size={16} />
              </Link>
            </div>

            <div className="space-y-4">
              {joinedGames.length === 0 ? (
                <div className="bg-white dark:bg-gray-900 p-10 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 text-center space-y-4">
                  <Trophy className="mx-auto text-gray-200 dark:text-gray-700" size={48} />
                  <p className="text-gray-400 font-medium">No registered matches found.</p>
                </div>
              ) : (
                joinedGames.map(game => (
                  <div key={game._id} className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center justify-between group hover:border-brand-primary transition-all">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-brand-green/10 text-brand-green rounded-2xl flex items-center justify-center font-black text-lg">
                        {game.gameType.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-black text-brand-dark dark:text-white">{game.gameType} Match ({game.skillLevel})</h4>
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                          {game.date ? game.date.replace(/-/g, '.') : ''} • {game.time}
                        </p>
                      </div>
                    </div>
                    <div className="text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest bg-emerald-100 text-emerald-600">
                      Joined
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

        {/* Action Sidebar */}
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-brand-dark dark:text-white px-2">Intelligence</h2>
          
          {/* Matchmaking */}
          <div className="bg-brand-dark p-8 rounded-[2.5rem] text-white relative overflow-hidden group border border-white/5">
            <div className="relative z-10">
              <h4 className="font-black text-xl mb-2">Matchmaking</h4>
              <Link to="/join-game" className="block w-full text-center bg-white/10 hover:bg-white/20 py-3 rounded-xl font-black text-xs transition-all border border-white/10">
                Join Match
              </Link>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl"></div>
          </div>

          <h2 className="text-2xl font-black text-brand-dark dark:text-white px-2">Account</h2>
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 divide-y divide-gray-50 dark:divide-gray-800 overflow-hidden shadow-sm">
            <Link to="/profile-setup" className="flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 dark:bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center">
                  <User size={20} />
                </div>
                <span className="font-bold text-brand-dark dark:text-white">Edit Profile</span>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </Link>
            <Link to="/cart" className="flex items-center justify-between p-6 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center">
                  <CreditCard size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-brand-dark dark:text-white">Billing & Cart</span>
                  {cartItems.length > 0 && <span className="text-[10px] font-black text-brand-primary">{cartItems.length} Items Pending</span>}
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </Link>
          </div>

          {/* Referral Reward */}
          <div className="bg-brand-primary p-8 rounded-[2.5rem] text-brand-dark relative overflow-hidden group shadow-xl shadow-emerald-500/10">
            <div className="relative z-10">
              <h4 className="font-black text-xl mb-2">Refer & Earn</h4>
              <p className="text-sm font-bold opacity-70 mb-6 leading-tight">Your code: <span className="bg-brand-dark text-white px-2 py-0.5 rounded ml-1 font-mono tracking-tighter">ZEN-{user._id.slice(-6).toUpperCase()}</span></p>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(`ZEN-${user._id.slice(-6).toUpperCase()}`);
                  alert('Referral code copied!');
                }}
                className="bg-brand-dark text-white px-6 py-3 rounded-xl font-black text-xs hover:scale-105 transition-all shadow-lg"
              >
                Copy Link
              </button>
            </div>
            <Zap size={120} className="absolute -bottom-10 -right-10 text-brand-dark/10 group-hover:rotate-12 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
