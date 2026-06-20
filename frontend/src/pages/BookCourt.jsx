import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Video, Info, Plus, Minus, ChevronLeft, ChevronRight, Star, ShoppingBag } from 'lucide-react';

const BookCourt = () => {
  const [courts, setCourts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Date State — defaults to today
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const today = new Date();
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  
  // Time State (6:00 AM to 11:59 PM)
  const [duration, setDuration] = useState(60);
  const [startTime, setStartTime] = useState(540); // 9:00 AM (9 * 60)
  const [selectedCourt, setSelectedCourt] = useState(null);
  
  const { user } = useContext(AuthContext);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourts = async () => {
      try {
        const { data } = await api.get('/api/courts');
        setCourts(data);
        if (data.length > 0) setSelectedCourt(data[0]._id);
      } catch (error) {
        console.error('Failed to fetch courts', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourts();
  }, []);

  // Helpers
  const formatTime = (mins) => {
    let h = Math.floor(mins / 60);
    let m = mins % 60;
    let ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${m.toString().padStart(2, '0')} ${ampm}`;
  };

  const currentYear = today.getFullYear();
  const daysInMonth = new Date(currentYear, selectedMonthIdx + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  if (loading) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="w-16 h-16 border-4 border-brand-green border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-brand-dark font-black text-xl animate-pulse">LOADING SCHEDULE...</p>
    </div>
  );

  if (!loading && courts.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h2 className="text-4xl font-black text-brand-dark mb-4">No Courts Available</h2>
      <p className="text-gray-500 mb-6">We couldn’t load any courts right now. Please check your network or try again shortly.</p>
      <button
        onClick={() => window.location.reload()}
        className="bg-brand-primary text-brand-dark px-8 py-4 rounded-3xl font-black hover:scale-105 transition-all"
      >
        Reload Courts
      </button>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto pb-44 px-4 bg-gray-50/30">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8 pt-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-brand-green text-brand-dark text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Live Now</span>
            <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Pickleball Arena • {currentYear}</span>
          </div>
          <h1 className="text-6xl font-black text-brand-dark tracking-tighter leading-none">Select Slots</h1>
        </div>
      </div>

      {/* Booking Guide Section */}
      <div className="bg-brand-green/5 border border-brand-green/20 rounded-[2.5rem] p-8 mb-12">
        <h2 className="text-xl font-black text-brand-dark mb-4 flex items-center gap-2">
          <Info className="text-brand-green" />
          Booking Guide
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm font-medium text-gray-600">
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span className="text-brand-green font-black">●</span>
              <span><strong>Select Slots:</strong> You’re choosing a time to book.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-green font-black">●</span>
              <span><strong>Pickleball:</strong> The sport selected.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-green font-black">●</span>
              <span><strong>Date Selection:</strong> Shows 2026 calendar (all months/days).</span>
            </li>
          </ul>
          <ul className="space-y-2">
            <li className="flex gap-2">
              <span className="text-brand-green font-black">●</span>
              <span><strong>Time Selection:</strong> 60 minutes duration (adjust with + / -).</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-green font-black">●</span>
              <span><strong>Court Options:</strong> 6 courts at ₹950 per slot.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-green font-black">●</span>
              <span><strong>Recording:</strong> Gameplay is recorded or camera-enabled.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Calendar Section (2026 Focused) */}
      <div className="bg-white rounded-[3rem] p-10 shadow-2xl mb-12 border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
          <div className="flex items-center gap-6 bg-gray-50 p-2 rounded-2xl border border-gray-100">
            <button 
              onClick={() => setSelectedMonthIdx(prev => Math.max(0, prev - 1))}
              className="p-3 hover:bg-white hover:shadow-lg rounded-xl transition-all disabled:opacity-30"
              disabled={selectedMonthIdx === 0}
            >
              <ChevronLeft size={24} />
            </button>
            <div className="text-center min-w-[200px]">
              <h2 className="text-3xl font-black text-brand-dark leading-none">{months[selectedMonthIdx]}</h2>
              <span className="text-xs font-black text-brand-green uppercase tracking-[0.2em] mt-1 block">Season {currentYear}</span>
            </div>
            <button 
              onClick={() => setSelectedMonthIdx(prev => Math.min(11, prev + 1))}
              className="p-3 hover:bg-white hover:shadow-lg rounded-xl transition-all disabled:opacity-30"
              disabled={selectedMonthIdx === 11}
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="flex gap-3">
            {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d, i) => (
              <div key={i} className="w-12 text-center text-[10px] font-black text-gray-300 uppercase tracking-tighter">{d}</div>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-7 md:grid-cols-10 lg:grid-cols-14 gap-3">
          {daysArray.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`h-16 rounded-3xl flex flex-col items-center justify-center transition-all duration-500 group ${
                selectedDay === day 
                ? 'bg-brand-green text-brand-dark shadow-2xl shadow-brand-green/40 scale-110 z-10' 
                : 'bg-gray-50 text-gray-400 hover:bg-brand-green/10 hover:text-brand-green hover:scale-105'
              }`}
            >
              <span className="text-[10px] font-black opacity-40 mb-1 leading-none">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][(day + new Date(currentYear, selectedMonthIdx, 1).getDay() - 1) % 7]}
              </span>
              <span className="text-xl font-black">{day}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time & Duration Section (6 AM - 11:59 PM) */}
      <div className="bg-white rounded-[3rem] p-10 shadow-2xl mb-12 border border-gray-100 overflow-hidden relative">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center text-brand-green">
              <Clock size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-brand-dark">Timing</h2>
              <p className="text-gray-400 font-bold text-sm tracking-tight">
                Slot: <span className="text-brand-green">{formatTime(startTime)}</span> — {formatTime(startTime + duration)}
              </p>
            </div>
          </div>
          
          <div className="bg-brand-dark p-3 rounded-3xl flex items-center gap-8 text-white shadow-2xl">
            <button onClick={() => setDuration(d => Math.max(30, d - 30))} className="w-12 h-12 bg-white/5 hover:bg-brand-green hover:text-brand-dark rounded-2xl flex items-center justify-center transition-all">
              <Minus size={24} />
            </button>
            <div className="text-center">
              <span className="block text-3xl font-black leading-none">{duration}</span>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-50">min</span>
            </div>
            <button onClick={() => setDuration(d => d + 30)} className="w-12 h-12 bg-white/5 hover:bg-brand-green hover:text-brand-dark rounded-2xl flex items-center justify-center transition-all">
              <Plus size={24} />
            </button>
          </div>
        </div>
        
        <div className="px-6 pb-4">
          <div className="relative h-4 bg-gray-100 rounded-full mb-8">
            <div 
              className="absolute h-full bg-brand-green rounded-full shadow-lg transition-all duration-300"
              style={{ left: '0', width: `${((startTime - 360) / (1440 - 360)) * 100}%` }}
            ></div>
            <input 
              type="range" 
              min="360" // 6:00 AM
              max="1410" // 11:30 PM
              step="30"
              value={startTime}
              onChange={(e) => setStartTime(parseInt(e.target.value))}
              className="absolute top-0 w-full h-full appearance-none bg-transparent cursor-pointer z-10 accent-brand-dark"
            />
          </div>
          <div className="flex justify-between text-[10px] font-black text-gray-300 uppercase tracking-[0.3em]">
            <span>06:00 AM</span>
            <span className="text-gray-500">12:00 PM</span>
            <span className="text-gray-500">06:00 PM</span>
            <span>11:59 PM</span>
          </div>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-black text-brand-dark mb-8 tracking-tight">Select Court</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courts.map((court, index) => {
            const isSelected = court._id === selectedCourt;
            const isBestValue = index === 0; // Highlight the first court as best value
            return (
              <button
                key={court._id}
                onClick={() => setSelectedCourt(court._id)}
                className={`group p-8 rounded-[2.5rem] text-left transition-all duration-300 flex flex-col justify-between min-h-96 border-4 relative overflow-hidden ${
                  isSelected
                    ? 'border-brand-green bg-brand-green/2 shadow-[0_20px_50px_-15px_rgba(16,185,129,0.15)]'
                    : 'border-gray-200 bg-white shadow-sm hover:border-brand-green/40 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                {/* Best Value Ribbon */}
                {isBestValue && (
                  <div className="absolute -left-8 top-6 bg-[#FFD02C] text-brand-dark px-10 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transform -rotate-12 shadow-md">
                    BEST VALUE
                  </div>
                )}

                {/* Top Row: MapPin Container & Video Rec Badge */}
                <div className="flex justify-between items-start w-full">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-brand-green text-brand-dark shadow-lg shadow-brand-green/20' : 'bg-gray-100 text-gray-400'
                  }`}>
                    <MapPin size={24} />
                  </div>
                  {court.hasRecording && (
                    <span className="flex items-center gap-1.5 bg-red-500 text-white px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-wider animate-pulse shadow-sm">
                      <Video size={12} className="fill-current" />
                      Live Rec
                    </span>
                  )}
                </div>

                {/* Middle: Title & Subtitle */}
                <div className="grow flex flex-col justify-center my-6">
                  <h3 className="font-black text-2xl text-brand-dark tracking-tight leading-tight group-hover:text-brand-green transition-colors">{court.name}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">{court.location || 'HSR LAYOUT • SECTOR 2'}</p>
                </div>

                {/* Bottom Row: Price & Chevron Button */}
                <div className="flex items-end justify-between pt-6 border-t border-gray-100 w-full">
                  <div>
                    <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 block mb-1 font-bold">Per Slot</span>
                    <span className="text-3xl font-black text-brand-dark">₹{court.price}</span>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-brand-green text-brand-dark shadow-md shadow-brand-green/20' 
                      : 'bg-gray-100 text-gray-400 group-hover:bg-brand-green group-hover:text-brand-dark group-hover:shadow-md'
                  }`}>
                    <ChevronRight size={20} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticky Booking Action */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-xl px-4 z-50">
        <button
          onClick={() => {
            const court = courts.find(c => c._id === selectedCourt);
            if (!court) return;
            
            addToCart({
              name: `${court.name} Booking`,
              price: court.price,
              date: `${selectedDay} ${months[selectedMonthIdx]} ${currentYear}`,
              time: `${formatTime(startTime)} - ${formatTime(startTime + duration)}`,
              courtId: selectedCourt,
              startTime,
              duration,
              dateObj: new Date(currentYear, selectedMonthIdx, selectedDay)
            });
            
            navigate('/cart');
          }}
          className="w-full bg-brand-dark text-white p-6 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] flex items-center justify-between group hover:scale-[1.02] transition-all active:scale-95"
        >
          <div className="flex flex-col items-start">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] opacity-40">Ready to Book</span>
            <span className="text-2xl font-black">₹{courts.find(c => c._id === selectedCourt)?.price || 950}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-black uppercase tracking-widest">Add to Cart</span>
            <div className="w-12 h-12 bg-brand-green text-brand-dark rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform">
              <ShoppingBag size={24} />
            </div>
          </div>
        </button>
      </div>

    </div>
  );
};

export default BookCourt;
