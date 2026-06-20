import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Clinics = () => {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', skillLevel: 'Beginner' });
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, name: user.name || '', phone: user.phone || '' }));
    }
  }, [user]);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        const { data } = await api.get('/api/clinics');
        setClinics(data);
      } catch (error) {
        console.error('Failed to fetch clinics', error);
      } finally {
        setLoading(false);
      }
    };
    fetchClinics();
  }, []);

  const handleEnroll = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` }
      };
      await api.post(`/api/clinics/${selectedClinic}/enroll`, formData, config);
      alert('Enrolled in clinic successfully!');
      setSelectedClinic(null);
      navigate('/dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to enroll');
    }
  };

  if (loading) return <div className="text-center py-20">Loading clinics...</div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Pro Clinics</h1>
        <p className="text-gray-600">Level up your game with our expert coaches</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clinics.map(clinic => {
          const enrolledUsers = clinic.enrolledUsers || [];
          const isFull = enrolledUsers.length >= clinic.availableSeats;
          const isEnrolled = user && enrolledUsers.some(u => {
            if (!u || !u.user) return false;
            const uid = typeof u.user === 'object' ? u.user._id : u.user;
            return uid === user._id;
          });
          
          return (
            <div key={clinic._id} className="card border-t-4 border-t-brand-yellow">
              <h2 className="text-2xl font-bold mb-1">Coach {clinic.coachName}</h2>
              <div className="text-brand-green font-medium mb-4">{clinic.days.join(', ')} • {clinic.time}</div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-600">Available Seats</span>
                  <span className="font-bold">{clinic.availableSeats - enrolledUsers.length}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-brand-yellow h-2.5 rounded-full" 
                    style={{ width: `${(enrolledUsers.length / clinic.availableSeats) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-500 mb-2">Enrolled Players</h4>
                <div className="flex flex-wrap gap-2">
                  {enrolledUsers.map((p, i) => (
                    <div key={i} className="text-xs bg-gray-200 px-2 py-1 rounded-full font-medium" title={p.skillLevel}>
                      {p.name}
                    </div>
                  ))}
                  {enrolledUsers.length === 0 && <span className="text-sm text-gray-400">Be the first to enroll!</span>}
                </div>
              </div>

              <button 
                onClick={() => {
                  if (!user) { navigate('/login'); return; }
                  setSelectedClinic(clinic._id);
                }}
                disabled={isFull || isEnrolled}
                className={`w-full py-3 rounded-lg font-bold transition-all ${
                  isEnrolled ? 'bg-brand-green text-white' :
                  isFull ? 'bg-gray-200 text-gray-500' : 'bg-brand-dark text-white hover:bg-gray-800'
                }`}
              >
                {isEnrolled ? 'Enrolled ✓' : isFull ? 'Clinic Full' : 'Enroll Now'}
              </button>
            </div>
          );
        })}
        {clinics.length === 0 && <p className="text-gray-500 col-span-full">No clinics scheduled currently.</p>}
      </div>

      {/* Enroll Modal */}
      {selectedClinic && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-4">Complete Details to Enroll</h2>
            <form onSubmit={handleEnroll} className="space-y-4">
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
                <button type="button" onClick={() => setSelectedClinic(null)} className="flex-1 py-2 bg-gray-200 rounded-lg font-bold hover:bg-gray-300">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2 bg-brand-dark text-white rounded-lg font-bold hover:bg-gray-800">
                  Confirm Enroll
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Clinics;
