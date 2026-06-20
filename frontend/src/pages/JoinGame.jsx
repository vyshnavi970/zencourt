import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const JoinGame = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);
  const [viewPlayerProfile, setViewPlayerProfile] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', skillLevel: 'Beginner' });
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);
  const [hostFormData, setHostFormData] = useState({
    skillLevel: 'Beginner',
    gameType: 'Singles',
    date: '',
    time: '',
    maxPlayers: 2
  });

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleGameTypeChange = (type) => {
    setHostFormData(prev => ({
      ...prev,
      gameType: type,
      maxPlayers: type === 'Singles' ? 2 : 4
    }));
  };

  const handleHostGame = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      await api.post('/api/games', hostFormData, config);
      alert('Game match hosted successfully!');
      setIsHostModalOpen(false);
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to host game');
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    if (timeString.includes('AM') || timeString.includes('PM')) return timeString;
    const [hourStr, minStr] = timeString.split(':');
    const hour = parseInt(hourStr);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const hour12 = hour % 12 || 12;
    return `${hour12.toString().padStart(2, '0')}:${minStr} ${ampm}`;
  };

  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, name: user.name || '', phone: user.phone || '' }));
    }
  }, [user]);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const { data } = await api.get('/api/games');
        setGames(data);
      } catch (error) {
        console.error('Failed to fetch games', error);
      } finally {
        setLoading(false);
      }
    };
    fetchGames();
  }, []);

  const handleJoin = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      await api.post(`/api/games/${selectedGame}/join`, formData);
      alert('Joined game successfully!');
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to join game');
    }
  };

  const filteredGames = filter === 'All' ? games : games.filter(g => g.skillLevel === filter);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-16 h-16 border-4 border-brand-green border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-brand-dark dark:text-white font-black text-xl animate-pulse uppercase tracking-widest">Loading Games...</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 pb-44">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8 pt-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-brand-green text-brand-dark text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Play Match</span>
            <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Community Hub • 2026</span>
          </div>
          <h1 className="text-6xl font-black text-brand-dark dark:text-white tracking-tighter leading-none">Join a Game</h1>
          <p className="max-w-2xl text-gray-500 dark:text-gray-400 text-md mt-4 leading-relaxed">
            Connect with other local players. Filter by your skill level, pick a singles or doubles match, and secure your spot on the court.
          </p>
        </div>

        {/* Skill Filters & Host Button */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-2.5 bg-white dark:bg-gray-950 p-2 rounded-4xl border border-gray-100 dark:border-gray-900 shadow-sm">
            {['All', 'Beginner', 'Intermediate', 'Advanced', 'Pro'].map(level => {
              const isActive = filter === level;
              return (
                <button 
                  key={level}
                  onClick={() => setFilter(level)}
                  className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                    isActive 
                      ? 'bg-brand-green text-brand-dark shadow-md shadow-brand-green/10' 
                      : 'text-gray-500 hover:text-brand-dark dark:hover:text-white'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredGames.map(game => {
          const isFull = game.players.length >= game.maxPlayers;
          const isJoined = user && game.players.some(p => p.user === user._id || (p.user && p.user._id === user._id));
          
          return (
            <div key={game._id} className="relative overflow-hidden bg-white dark:bg-gray-950 border border-gray-150 dark:border-gray-900 rounded-4xl p-8 shadow-sm hover:shadow-xl transition-all duration-300">
              {/* Skill Badge */}
              <div className="absolute top-0 right-0 bg-[#FFD02C] text-brand-dark text-[9px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest">
                {game.skillLevel}
              </div>
              
              {/* Card Header (Game Type & Date) */}
              <div className="mt-4 mb-2 flex items-center justify-between">
                <span className="font-black text-2xl text-brand-dark dark:text-white tracking-tight">{game.gameType}</span>
                <span className="bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400 text-[10px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider">
                  {game.date ? game.date.replace(/-/g, '.') : ''} • {formatTime(game.time)}
                </span>
              </div>
              
              {/* Players Section */}
              <div className="mb-8 mt-6">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Players ({game.players.length}/{game.maxPlayers})</h4>
                <div className="flex items-center gap-2">
                  {game.players.map((p, i) => (
                    <div 
                      key={i} 
                      onClick={() => setViewPlayerProfile(p)}
                      className="w-9 h-9 rounded-full bg-brand-green text-brand-dark flex items-center justify-center font-black text-xs border border-white dark:border-gray-950 shadow-sm cursor-pointer hover:scale-110 hover:-rotate-6 transition-all duration-200" 
                      title={`View ${p.name}'s Profile`}
                    >
                      {p.name.charAt(0).toUpperCase()}
                    </div>
                  ))}
                  {[...Array(Math.max(0, game.maxPlayers - game.players.length))].map((_, i) => (
                    <div key={`empty-${i}`} className="w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-900 border border-dashed border-gray-250 dark:border-gray-800"></div>
                  ))}
                </div>
              </div>
              
              {/* Action Button */}
              <button 
                onClick={() => {
                  if (!user) { navigate('/login'); return; }
                  setSelectedGame(game._id);
                }}
                disabled={isFull || isJoined}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all duration-300 ${
                  isJoined ? 'bg-brand-green text-brand-dark cursor-default shadow-md shadow-brand-green/20' :
                  isFull ? 'bg-gray-105 text-gray-400 cursor-not-allowed dark:bg-gray-900 dark:text-gray-600' : 'bg-brand-dark hover:bg-gray-800 dark:bg-white dark:text-brand-dark dark:hover:bg-gray-200 text-white shadow-lg active:scale-95'
                }`}
              >
                {isJoined ? 'Joined ✓' : isFull ? 'Game Full' : 'Join Game'}
              </button>
            </div>
          );
        })}
        {filteredGames.length === 0 && (
          <p className="text-gray-500 dark:text-gray-400 col-span-full text-center py-10 font-bold">No games found for this skill level.</p>
        )}
      </div>

      {/* Join Modal */}
      {selectedGame && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity">
          <div className="bg-white dark:bg-gray-950 rounded-[2.5rem] p-10 max-w-md w-full border border-gray-100 dark:border-gray-900 shadow-2xl">
            <h2 className="text-3xl font-black text-brand-dark dark:text-white tracking-tight mb-6">Complete Registration</h2>
            <form onSubmit={handleJoin} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Name</label>
                <input 
                  type="text" 
                  required 
                  className="input-field rounded-2xl py-3 border-gray-200 dark:border-gray-800 dark:bg-gray-900 dark:text-white" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  className="input-field rounded-2xl py-3 border-gray-200 dark:border-gray-800 dark:bg-gray-900 dark:text-white" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Your Skill Level</label>
                <select 
                  className="input-field rounded-2xl py-3 border-gray-200 dark:border-gray-800 dark:bg-gray-900 dark:text-white"
                  value={formData.skillLevel}
                  onChange={(e) => setFormData({...formData, skillLevel: e.target.value})}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Pro">Pro</option>
                </select>
              </div>
              <div className="flex gap-4 mt-8 pt-4 border-t border-gray-50 dark:border-gray-900">
                <button type="button" onClick={() => setSelectedGame(null)} className="flex-1 py-4 bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-850 dark:text-gray-300 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-4 bg-brand-dark hover:bg-gray-800 dark:bg-white dark:text-brand-dark dark:hover:bg-gray-200 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all">
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Player Profile Modal */}
      {viewPlayerProfile && (
        <div className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity">
          <div className="bg-white dark:bg-gray-950 rounded-[2.5rem] p-10 max-w-sm w-full border border-gray-100 dark:border-gray-900 shadow-2xl relative">
            <button 
              onClick={() => setViewPlayerProfile(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-brand-dark dark:hover:text-white transition-colors text-lg"
            >
              ✕
            </button>
            <div className="text-center">
              <div className="w-20 h-20 bg-brand-green text-brand-dark rounded-full mx-auto flex items-center justify-center text-3xl font-black mb-4 shadow-lg shadow-brand-green/20">
                {viewPlayerProfile.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-black text-brand-dark dark:text-white tracking-tight leading-none mb-2">{viewPlayerProfile.name}</h2>
              <div className="inline-block bg-[#FFD02C] text-brand-dark text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm mb-6">
                Skill: {viewPlayerProfile.skillLevel}
              </div>
              
              <div className="space-y-4 text-left bg-gray-50 dark:bg-gray-900/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-900">
                <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-900 pb-3">
                  <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Gender</span>
                  <span className="font-bold text-sm text-brand-dark dark:text-white">{viewPlayerProfile.user?.gender || 'Not specified'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Age</span>
                  <span className="font-bold text-sm text-brand-dark dark:text-white">{viewPlayerProfile.user?.age || 'Not specified'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinGame;
