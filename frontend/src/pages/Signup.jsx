import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [receivedOtp, setReceivedOtp] = useState('');
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { sendOTP, verifyOTP } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await sendOTP(phone);
    setLoading(false);

    if (!res.success) {
      setError(res.message);
      return;
    }

    if (res.otp) {
      setReceivedOtp(res.otp);
    }
    setStep(2);
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await verifyOTP(phone, otp, name);
    setLoading(false);

    if (res.success) {
      const userData = res.data;
      const profileDone = userData?.age && userData?.gender;
      navigate(profileDone ? '/dashboard' : '/profile-setup');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-8 rounded-2xl shadow-xl">
      <h2 className="text-3xl font-bold text-center mb-8">Create Account</h2>
      {error && <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm">{error}</div>}

      {step === 1 ? (
        <form onSubmit={handleSendOTP} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">+91</span>
              <input
                type="tel"
                className="input-field pl-14"
                placeholder="00000 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                pattern="[0-9]{10}"
              />
            </div>
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
            {loading ? 'Sending OTP...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-6">
          <div className="bg-brand-green/10 border border-brand-green/20 p-4 rounded-2xl">
            <p className="text-[10px] font-black text-brand-green uppercase tracking-[0.2em] mb-1">Testing Mode active</p>
            <p className="text-brand-dark font-black text-xl tracking-[0.2em]">OTP: {receivedOtp}</p>
            <p className="text-[9px] text-gray-400 mt-1 italic">This will be hidden once Twilio keys are added.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
            <input
              type="text"
              className="input-field text-center tracking-[0.35em] text-xl"
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
            />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full text-lg">
            {loading ? 'Verifying...' : 'Verify OTP'}
          </button>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="w-full text-center text-gray-500 hover:text-brand-dark font-semibold"
          >
            Change Number
          </button>
        </form>
      )}

      <p className="mt-6 text-center text-gray-600">
        Already have an account? <Link to="/login" className="text-brand-green font-semibold">Log in</Link>
      </p>
    </div>
  );
};

export default Signup;
