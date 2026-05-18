import { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Calendar, Clock, MapPin, XCircle, CheckCircle, Download, FileText } from 'lucide-react';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/api/bookings/my-bookings');
      setBookings(data);
    } catch (err) {
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      await api.delete(`/api/bookings/${id}`);
      setBookings(prev => prev.filter(b => b._id !== id));
      alert('Booking cancelled successfully');
    } catch (err) {
      alert(err.response?.data?.message || 'Cancellation failed');
    }
  };

  const handleViewTicket = (booking) => {
    setSelectedBooking(booking);
  };

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-black text-brand-dark tracking-tighter">My Bookings</h1>
        <div className="bg-brand-primary/10 text-brand-primary px-4 py-2 rounded-full font-bold text-sm">
          {bookings.length} Total
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-4xl shadow-sm border border-gray-100">
          <p className="text-gray-400 text-lg">No bookings found yet.</p>
          <a href="/book-court" className="inline-block mt-6 btn-primary px-10">Book a Slot</a>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div key={booking._id} className="bg-white rounded-4xl p-6 shadow-sm border border-gray-50 flex flex-col md:flex-row gap-6 items-center group hover:shadow-xl transition-all duration-500">
              <div className="w-full md:w-48 h-32 bg-gray-50 rounded-2xl flex flex-col items-center justify-center border border-gray-100 group-hover:bg-brand-primary/5 transition-colors">
                <span className="text-brand-primary font-black text-2xl">{new Date(booking.slot?.startTime).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}</span>
                <span className="text-gray-400 font-bold text-xs uppercase tracking-widest">{new Date(booking.slot?.startTime).toLocaleDateString('en-IN', { year: 'numeric' })}</span>
              </div>

              <div className="grow space-y-2 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h3 className="text-xl font-black text-brand-dark">{booking.court?.name || 'Pickleball Court'}</h3>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${
                    booking.paymentStatus === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {booking.paymentStatus}
                  </span>
                </div>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm font-bold text-gray-500">
                  <span className="flex items-center gap-1"><Clock size={16} className="text-brand-primary" /> {new Date(booking.slot?.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  <span className="flex items-center gap-1"><MapPin size={16} className="text-brand-primary" /> HSR Layout</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => handleViewTicket(booking)}
                  className="p-3 bg-gray-50 text-brand-dark rounded-xl hover:bg-brand-primary hover:text-white transition-all shadow-sm"
                  title="View Ticket"
                >
                  <FileText size={20} />
                </button>
                <button 
                  onClick={() => handleCancel(booking._id)}
                  className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm"
                  title="Cancel Booking"
                >
                  <XCircle size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QR Ticket Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 bg-brand-dark/80 backdrop-blur-md z-100 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-[3rem] p-10 text-center relative animate-zoom-in">
            <button 
              onClick={() => setSelectedBooking(null)}
              className="absolute top-6 right-6 text-gray-300 hover:text-brand-dark"
            >
              <XCircle size={32} />
            </button>
            
            <div className="mb-8">
              <h2 className="text-3xl font-black text-brand-dark tracking-tighter">Your Ticket</h2>
              <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mt-2">ZenCourt HSR Layout</p>
            </div>

            <div className="bg-brand-green/10 p-12 rounded-[2.5rem] mb-8 flex flex-col items-center justify-center border-4 border-white shadow-inner">
              <CheckCircle size={80} className="text-brand-green mb-4" />
              <span className="text-sm font-black text-brand-green uppercase tracking-widest">Valid Booking</span>
            </div>

            <div className="space-y-4 mb-8 text-left bg-gray-50 p-6 rounded-2xl">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-xs font-bold text-gray-400 uppercase">Court</span>
                <span className="text-sm font-black">{selectedBooking.court?.name}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-xs font-bold text-gray-400 uppercase">Date</span>
                <span className="text-sm font-black">{new Date(selectedBooking.slot?.startTime).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs font-bold text-gray-400 uppercase">Time</span>
                <span className="text-sm font-black">{new Date(selectedBooking.slot?.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
            </div>

            <button className="w-full btn-primary py-4 flex items-center justify-center gap-2 rounded-2xl shadow-xl shadow-brand-primary/20">
              <Download size={20} />
              Download Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
