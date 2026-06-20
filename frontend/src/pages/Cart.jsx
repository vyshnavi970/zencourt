import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { Trash2, ArrowLeft, Clock, MapPin, Calendar, ShoppingBag, Zap } from 'lucide-react';
import api from '../utils/api';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, getCartTotal, clearCart } = useCart();
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const handleRemoveItem = (index) => {
    removeFromCart(index);
  };

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (cartItems.length === 0) {
      alert('Cart is empty');
      return;
    }

    setLoading(true);
    try {
      // Create booking for each item in cart
      for (const item of cartItems) {
        const bookingData = {
          userId: user._id,
          courtId: item.courtId,
          date: item.dateObj || new Date(item.date),
          startTime: item.startTime,
          duration: item.duration,
          totalPrice: item.price,
          status: 'pending',
        };

        const response = await api.post('/api/bookings', bookingData);
        
        if (response.data?.razorpayOrderId) {
          // Initiate Razorpay payment
          const options = {
            key: process.env.REACT_APP_RAZORPAY_KEY || 'rzp_test_YOUR_KEY',
            amount: item.price * 100,
            currency: 'INR',
            name: 'ZenCourt',
            description: item.name,
            order_id: response.data.razorpayOrderId,
            handler: async (paymentResponse) => {
              try {
                const verifyResponse = await api.post('/api/payments/verify', {
                  orderId: response.data.razorpayOrderId,
                  paymentId: paymentResponse.razorpay_payment_id,
                  signature: paymentResponse.razorpay_signature,
                });

                if (verifyResponse.data.success) {
                  removeFromCart(cartItems.indexOf(item));
                }
              } catch (error) {
                console.error('Payment verification failed:', error);
                alert('Payment verification failed');
              }
            },
            prefill: {
              name: user.name,
              email: user.email,
              contact: user.phone,
            },
          };

          const razorpay = new window.Razorpay(options);
          razorpay.open();
        }
      }

      clearCart();
      navigate('/booking-confirmation');
    } catch (error) {
      console.error('Checkout failed:', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="text-center space-y-6">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
            <ShoppingBag size={48} className="text-gray-400" />
          </div>
          <div>
            <h2 className="text-4xl font-black text-brand-dark mb-2">Your Cart is Empty</h2>
            <p className="text-gray-500 font-bold">Let's book some pickleball courts!</p>
          </div>
          <button
            onClick={() => navigate('/book-court')}
            className="inline-flex items-center gap-2 bg-brand-primary text-brand-dark px-8 py-4 rounded-2xl font-black hover:scale-105 transition-all"
          >
            <ArrowLeft size={20} />
            Back to Book Court
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <div>
          <button
            onClick={() => navigate('/book-court')}
            className="flex items-center gap-2 text-brand-primary font-bold hover:underline mb-4"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h1 className="text-5xl font-black text-brand-dark tracking-tighter">Your Cart</h1>
          <p className="text-gray-500 font-bold mt-2">{cartItems.length} booking{cartItems.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {/* Cart Items */}
      <div className="space-y-6 mb-12">
        {cartItems.map((item, idx) => (
          <div
            key={idx}
            className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-md hover:shadow-lg transition-all"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              {/* Left: Item Details */}
              <div className="flex-1 space-y-4">
                <h3 className="text-2xl font-black text-brand-dark">{item.name}</h3>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar size={18} className="text-brand-green" />
                    <span className="font-bold">{item.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock size={18} className="text-brand-green" />
                    <span className="font-bold">{item.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin size={18} className="text-brand-green" />
                    <span className="font-bold">HSR Layout • Sector 2</span>
                  </div>
                </div>
              </div>

              {/* Right: Price & Actions */}
              <div className="flex flex-col items-end gap-4">
                <div className="text-right">
                  <p className="text-[12px] uppercase tracking-widest text-gray-400 font-bold mb-1">Price</p>
                  <p className="text-4xl font-black text-brand-dark">₹{item.price}</p>
                </div>
                <button
                  onClick={() => handleRemoveItem(idx)}
                  className="p-3 bg-red-50 text-red-500 rounded-2xl hover:bg-red-100 transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="bg-brand-dark text-white rounded-[3rem] p-10 mb-12 space-y-6">
        <h2 className="text-2xl font-black flex items-center gap-2">
          <Zap size={28} className="fill-brand-primary text-brand-primary" />
          Order Summary
        </h2>

        <div className="space-y-4 border-t border-white/10 pt-6">
          <div className="flex justify-between items-center">
            <span className="font-bold opacity-70">Subtotal ({cartItems.length} items)</span>
            <span className="text-2xl font-black">₹{getCartTotal()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="font-bold opacity-70">Convenience Fee</span>
            <span className="text-lg font-bold">₹0</span>
          </div>
          <div className="flex justify-between items-center pt-4 border-t border-white/10">
            <span className="text-lg font-black uppercase tracking-widest">Total Amount</span>
            <span className="text-4xl font-black">₹{getCartTotal()}</span>
          </div>
        </div>
      </div>

      {/* Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6 shadow-2xl">
        <div className="max-w-4xl mx-auto flex gap-4">
          <button
            onClick={() => navigate('/book-court')}
            className="flex-1 border-2 border-brand-dark text-brand-dark px-6 py-4 rounded-2xl font-black hover:bg-gray-50 transition-all"
          >
            Continue Shopping
          </button>
          <button
            onClick={handleCheckout}
            disabled={loading}
            className="flex-1 bg-brand-primary text-brand-dark px-6 py-4 rounded-2xl font-black hover:scale-105 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? 'Processing...' : `Proceed to Payment (₹${getCartTotal()})`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
