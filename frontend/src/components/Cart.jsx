import React from 'react';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import { Trash2, ShoppingBag, CreditCard } from 'lucide-react';

const Cart = () => {
  const { cartItems, removeFromCart, getCartTotal, clearCart } = useCart();

  const handlePayment = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    try {
      const totalAmount = getCartTotal();
      
      // 1. Create order on backend
      const { data: order } = await axios.post('/api/payments/create-order', {
        amount: totalAmount
      });

      // 2. Open Razorpay Checkout
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_your_key_id",
        amount: order.amount,
        currency: order.currency,
        name: "ZenCourt",
        description: "Court Booking & Clinic Payment",
        order_id: order.id,
        handler: async function (response) {
          try {
            // 3. Verify payment on backend
            await axios.post('/api/payments/verify', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            
            alert("Payment Successful! Your slots are booked.");
            clearCart();
          } catch (err) {
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: "User Name",
          email: "user@example.com",
          contact: "9999999999"
        },
        theme: {
          color: "#10B981" // Brand green
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.error("Payment error:", error);
      alert("Error initiating payment. Please try again.");
    }
  };

  const handleCashOnDelivery = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    
    // Simulate booking API call
    try {
      alert("Booking Successful! Please pay at the court on arrival.");
      clearCart();
    } catch (err) {
      alert("Booking failed. Please try again.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingBag className="text-brand-primary w-8 h-8" />
        <h1 className="text-3xl font-bold text-gray-900">Your Cart</h1>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
          <p className="text-gray-500 text-lg mb-6">Your cart is currently empty.</p>
          <a href="/book-court" className="bg-brand-primary text-white px-8 py-3 rounded-full font-semibold hover:bg-brand-dark transition-all">
            Browse Courts
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
                  <p className="text-brand-primary font-medium">₹ {item.price}</p>
                  {item.date && <p className="text-sm text-gray-500">{item.date} | {item.time}</p>}
                </div>
                <button 
                  onClick={() => removeFromCart(index)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-fit sticky top-24">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹ {getCartTotal()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (GST)</span>
                <span>₹ 0</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>₹ {getCartTotal()}</span>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <button 
                onClick={handlePayment}
                className="w-full bg-brand-dark text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg"
              >
                <CreditCard size={20} />
                Pay Online (Razorpay)
              </button>
              
              <button 
                onClick={handleCashOnDelivery}
                className="w-full bg-brand-primary text-brand-dark py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-brand-green/80 transition-all shadow-lg shadow-emerald-100"
              >
                <span className="text-xl">💵</span>
                Pay at Court (Cash)
              </button>
            </div>
            
            <p className="text-xs text-center text-gray-400 mt-6 italic">
              Secure payments powered by ZenCourt
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
