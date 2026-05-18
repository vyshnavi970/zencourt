import { useState, useContext, useEffect } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { 
  BarChart3, 
  Users, 
  MapPin, 
  Calendar, 
  Trophy, 
  Plus, 
  TrendingUp, 
  PieChart,
  LayoutDashboard
} from 'lucide-react';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('overview');

  const [courtData, setCourtData] = useState({ name: '', location: 'HSR Layout, Bangalore' });
  const [gameData, setGameData] = useState({ skillLevel: 'Beginner', gameType: 'Singles', date: '', time: '', maxPlayers: 2 });
  const [clinicData, setClinicData] = useState({ coachName: '', time: '', availableSeats: 10, days: 'Mon,Wed' });
  const [eventData, setEventData] = useState({ name: '', date: '', time: '', location: 'HSR Layout, Bangalore', entryFee: 500 });

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" />;
  }

  const config = {
    headers: { Authorization: `Bearer ${user.token}` }
  };

  const handleCreateCourt = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/courts', courtData);
      alert('Court created');
      setCourtData({ name: '', location: 'HSR Layout, Bangalore' });
    } catch (err) { alert('Error creating court'); }
  };

  const handleCreateGame = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/games', gameData);
      alert('Game created');
    } catch (err) { alert('Error creating game'); }
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-5xl font-black text-brand-dark tracking-tighter">Admin <span className="text-brand-primary">Command</span></h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2">Global Operations Control</p>
        </div>
        <div className="flex bg-white p-2 rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
            { id: 'court', icon: MapPin, label: 'Courts' },
            { id: 'game', icon: Trophy, label: 'Games' },
            { id: 'clinic', icon: Users, label: 'Clinics' },
            { id: 'event', icon: Calendar, label: 'Events' }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                activeTab === tab.id ? 'bg-brand-dark text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-emerald-50 text-emerald-500 rounded-3xl"><TrendingUp size={24} /></div>
                <span className="text-xs font-black text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full">+14%</span>
              </div>
              <span className="block text-5xl font-black text-brand-dark mb-1">₹84,200</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Revenue (May)</span>
            </div>
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-blue-50 text-blue-500 rounded-3xl"><Users size={24} /></div>
                <span className="text-xs font-black text-blue-500 bg-blue-50 px-3 py-1 rounded-full">+22</span>
              </div>
              <span className="block text-5xl font-black text-brand-dark mb-1">342</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Total Active Users</span>
            </div>
            <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-8">
                <div className="p-4 bg-purple-50 text-purple-500 rounded-3xl"><PieChart size={24} /></div>
                <span className="text-xs font-black text-purple-500 bg-purple-50 px-3 py-1 rounded-full">85%</span>
              </div>
              <span className="block text-5xl font-black text-brand-dark mb-1">64%</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Avg. Occupancy</span>
            </div>
          </div>
          
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 h-96 flex flex-col items-center justify-center text-center">
            <BarChart3 size={64} className="text-gray-100 mb-6" />
            <h3 className="text-2xl font-black text-brand-dark">Revenue Insights</h3>
            <p className="text-gray-400 font-medium">Install Chart.js to visualize live performance data.</p>
          </div>
        </div>
      )}

      {activeTab !== 'overview' && (
        <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-50 max-w-2xl">
          {activeTab === 'court' && (
            <form onSubmit={handleCreateCourt} className="space-y-6">
              <h2 className="text-3xl font-black text-brand-dark mb-4">Add New Court</h2>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2">Court Identity</label>
                <input type="text" placeholder="e.g. Center Court Alpha" className="w-full bg-gray-50 p-5 rounded-2xl outline-none focus:ring-2 ring-brand-primary border-none text-lg font-bold" value={courtData.name} onChange={e => setCourtData({...courtData, name: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest ml-2">Location Sector</label>
                <input type="text" placeholder="HSR Layout, Bangalore" className="w-full bg-gray-50 p-5 rounded-2xl outline-none focus:ring-2 ring-brand-primary border-none font-bold" value={courtData.location} onChange={e => setCourtData({...courtData, location: e.target.value})} />
              </div>
              <button type="submit" className="w-full btn-primary py-5 text-xl shadow-xl shadow-emerald-500/20">Initialize Court</button>
            </form>
          )}

          {activeTab === 'game' && (
            <form onSubmit={handleCreateGame} className="space-y-6">
              <h2 className="text-3xl font-black text-brand-dark mb-4">Launch Game Slot</h2>
              <div className="grid grid-cols-2 gap-4">
                <select className="bg-gray-50 p-5 rounded-2xl font-bold" value={gameData.skillLevel} onChange={e => setGameData({...gameData, skillLevel: e.target.value})}>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>Pro</option>
                </select>
                <select className="bg-gray-50 p-5 rounded-2xl font-bold" value={gameData.gameType} onChange={e => setGameData({...gameData, gameType: e.target.value})}>
                  <option>Singles</option><option>Doubles</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="date" className="bg-gray-50 p-5 rounded-2xl font-bold" value={gameData.date} onChange={e => setGameData({...gameData, date: e.target.value})} required />
                <input type="time" className="bg-gray-50 p-5 rounded-2xl font-bold" value={gameData.time} onChange={e => setGameData({...gameData, time: e.target.value})} required />
              </div>
              <button type="submit" className="w-full btn-primary py-5 text-xl shadow-xl shadow-emerald-500/20">Publish Game</button>
            </form>
          )}
          
          <p className="mt-8 text-center text-gray-400 text-sm font-bold uppercase tracking-widest">
            More Tabs coming soon...
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
