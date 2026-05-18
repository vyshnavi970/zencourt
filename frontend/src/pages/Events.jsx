import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get('/api/events');
        setEvents(data);
      } catch (error) {
        console.error('Failed to fetch events', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const handleRegister = async (eventId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      await api.post(`/api/events/${eventId}/register`, {});
      alert('Registered for event successfully!');
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to register');
    }
  };

  if (loading) return <div className="text-center py-20">Loading events...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tournaments & Events</h1>
        <p className="text-gray-600">Compete, win, and be part of the community.</p>
      </div>
      
      <div className="space-y-6">
        {events.map(event => {
          const isRegistered = user && event.participants.some(p => p._id === user._id);
          
          return (
            <div key={event._id} className="card md:flex justify-between items-center bg-white">
              <div className="mb-4 md:mb-0">
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-bold mb-3">
                  Upcoming
                </span>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{event.name}</h2>
                <div className="flex flex-col md:flex-row gap-2 md:gap-6 text-gray-600 text-sm">
                  <span className="flex items-center gap-1">📍 {event.location}</span>
                  <span className="flex items-center gap-1">📅 {event.date} at {event.time}</span>
                  <span className="flex items-center gap-1 font-semibold text-brand-dark">💰 ₹{event.entryFee} Entry</span>
                </div>
                <div className="mt-3 text-sm text-gray-500">
                  {event.participants.length} players registered
                </div>
              </div>
              
              <button 
                onClick={() => handleRegister(event._id)}
                disabled={isRegistered}
                className={`w-full md:w-auto px-8 py-3 rounded-xl font-bold transition-all shadow-md ${
                  isRegistered ? 'bg-purple-600 text-white shadow-purple-500/30' : 'bg-brand-dark text-white hover:bg-gray-800 shadow-gray-900/30'
                }`}
              >
                {isRegistered ? 'Registered ✓' : 'Register Now'}
              </button>
            </div>
          );
        })}
        {events.length === 0 && <p className="text-gray-500 text-center py-10 bg-white rounded-xl shadow-sm border border-gray-100">No upcoming events right now. Check back later!</p>}
      </div>
    </div>
  );
};

export default Events;
