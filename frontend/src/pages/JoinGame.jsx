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
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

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
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to join game');
    }
  };

  const filteredGames = filter === 'All' ? games : games.filter(g => g.skillLevel === filter);

  if (loading) return <div className="text-center py-20">Loading games...</div>;

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold">Join a Game</h1>
        <div className="flex gap-2">
          {['All', 'Beginner', 'Intermediate', 'Advanced', 'Pro'].map(level => (
            <button 
              key={level}
              onClick={() => setFilter(level)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                filter === level ? 'bg-brand-dark text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
      
      <div className="grid md:grid-cols-3 gap-6">
        {filteredGames.map(game => {
          const isFull = game.players.length >= game.maxPlayers;
          const isJoined = user && game.players.some(p => p.user === user._id);
          
          return (
            <div key={game._id} className="card relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-yellow text-brand-dark text-xs font-bold px-3 py-1 rounded-bl-lg">
                {game.skillLevel}
              </div>
              <div className="mt-4 mb-2 flex items-center justify-between">
                <span className="font-bold text-lg">{game.gameType}</span>
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {game.date} • {game.time}
                </span>
              </div>
              
              <div className="mb-6 mt-4">
                <h4 className="text-sm font-semibold text-gray-500 mb-2">Players ({game.players.length}/{game.maxPlayers})</h4>
                <div className="flex -space-x-2">
                  {game.players.map((p, i) => (
                    <div 
                      key={i} 
                      onClick={() => setViewPlayerProfile(p)}
                      className="w-8 h-8 rounded-full bg-brand-green flex items-center justify-center text-white text-xs font-bold border-2 border-white cursor-pointer hover:bg-brand-dark transition-colors" 
                      title={`View ${p.name}'s Profile`}
                    >
                      {p.name.charAt(0).toUpperCase()}
                    </div>
                  ))}
                  {[...Array(Math.max(0, game.maxPlayers - game.players.length))].map((_, i) => (
                    <div key={`empty-${i}`} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={() => {
                  if (!user) { navigate('/login'); return; }
                  setSelectedGame(game._id);
                }}
                disabled={isFull || isJoined}
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  isJoined ? 'bg-brand-green text-white' :
                  isFull ? 'bg-gray-200 text-gray-500' : 'bg-brand-dark text-white hover:bg-gray-800'
                }`}
              >
                {isJoined ? 'Joined ✓' : isFull ? 'Game Full' : 'Join Game'}
              </button>
            </div>
          );
        })}
        {filteredGames.length === 0 && <p className="text-gray-500 col-span-full">No games found for this skill level.</p>}
      </div>

      {/* Join Modal */}
      {selectedGame && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Complete Details to Join</h2>
            <form onSubmit={handleJoin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input 
                  type="text" 
                  required 
                  className="input-field" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  className="input-field" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Your Skill Level</label>
                <select 
                  className="input-field"
                  value={formData.skillLevel}
                  onChange={(e) => setFormData({...formData, skillLevel: e.target.value})}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Pro">Pro</option>
                </select>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="button" onClick={() => setSelectedGame(null)} className="flex-1 py-2 bg-gray-200 rounded-lg font-bold hover:bg-gray-300">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2 bg-brand-dark text-white rounded-lg font-bold hover:bg-gray-800">
                  Confirm Join
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Player Profile Modal */}
      {viewPlayerProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-8 max-w-sm w-full shadow-2xl relative">
            <button 
              onClick={() => setViewPlayerProfile(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            >
              ✕
            </button>
            <div className="text-center">
              <div className="w-20 h-20 bg-brand-green rounded-full mx-auto flex items-center justify-center text-3xl text-white font-bold mb-4 shadow-lg">
                {viewPlayerProfile.name.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-bold text-gray-800">{viewPlayerProfile.name}</h2>
              <div className="inline-block bg-brand-yellow text-brand-dark text-xs font-bold px-3 py-1 rounded-full mt-2 mb-6 shadow-sm">
                Skill: {viewPlayerProfile.skillLevel}
              </div>
              
              <div className="space-y-3 text-left bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                  <span className="text-sm font-semibold text-gray-500">Gender</span>
                  <span className="font-bold text-gray-800">{viewPlayerProfile.user?.gender || 'Not specified'}</span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-sm font-semibold text-gray-500">Age</span>
                  <span className="font-bold text-gray-800">{viewPlayerProfile.user?.age || 'Not specified'}</span>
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
