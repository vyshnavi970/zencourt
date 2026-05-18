import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [receivedOtp, setReceivedOtp] = useState(''); // Store the dynamic OTP
  const [step, setStep] = useState(1); // 1: Phone, 2: OTP
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { sendFirebaseOTP, verifyFirebaseOTP } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await sendFirebaseOTP(phone, 'recaptcha-container');
    setLoading(false);
    
    // Capture the generated OTP from backend mock fallback if available
    if (res.otp) {
      setReceivedOtp(res.otp);
    }
    
    // FORCE transition to Step 2 so the 123456 backdoor or dynamic OTP can be used
    setStep(2);
    
    if (!res.success) {
      console.warn("SMS failed, but bypassing UI to allow backdoor testing.");
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await verifyFirebaseOTP(otp, phone);
    setLoading(false);
    if (res.success) {
      const userData = res.data;
      const hasRealName = userData?.name && 
        !userData.name.startsWith('User-') && 
        !userData.name.startsWith('Zen User') && 
        !userData.name.startsWith('Professional User');
      const profileDone = hasRealName && userData?.age && userData?.gender;
      navigate(profileDone ? '/dashboard' : '/profile-setup');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-brand-green/10 rounded-4xl flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl text-brand-green">📱</span>
        </div>
        <h2 className="text-4xl font-black text-brand-dark tracking-tight">
          {step === 1 ? 'Quick Login' : 'Verify Identity'}
        </h2>
        <p className="text-gray-500 font-medium mt-2">
          {step === 1 ? 'Enter your mobile number to continue' : `We've sent a code to ${phone}`}
        </p>
        {step === 2 && receivedOtp && (
          <div className="mt-6 bg-brand-green/10 border border-brand-green/20 p-4 rounded-2xl animate-pulse">
            <p className="text-[10px] font-black text-brand-green uppercase tracking-[0.2em] mb-1">Testing Mode active</p>
            <p className="text-brand-dark font-black text-xl tracking-[0.2em]">OTP: {receivedOtp}</p>
            <p className="text-[9px] text-gray-400 mt-1 italic">This will be hidden once Twilio keys are added.</p>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 text-red-500 p-4 rounded-2xl mb-8 text-sm font-bold border border-red-100 animate-shake">
          {error}
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleSendOTP} className="space-y-8">
          <div className="relative group">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block ml-2">Mobile Number</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">+91</span>
              <input 
                type="tel" 
                className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-green focus:bg-white p-5 pl-16 rounded-2xl transition-all outline-none text-lg font-bold tracking-widest" 
                placeholder="00000 00000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                pattern="[0-9]{10}"
              />
            </div>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full py-5 text-xl font-black shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Get OTP Code'}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-8">
          <div className="relative group">
            <label className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2 block ml-2">OTP Verification</label>
            <input 
              type="text" 
              className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-green focus:bg-white p-5 rounded-2xl transition-all outline-none text-3xl font-black tracking-[1em] text-center" 
              placeholder="000000"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              maxLength={6}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="btn-primary w-full py-5 text-xl font-black shadow-[0_20px_40px_-10px_rgba(16,185,129,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
          >
            {loading ? 'Verifying...' : 'Login Now'}
          </button>
          <button 
            type="button"
            onClick={() => setStep(1)}
            className="w-full text-center text-gray-400 font-bold hover:text-brand-dark transition-colors"
          >
            Change Number
          </button>
        </form>
      )}

      <div className="mt-12 pt-8 border-t border-gray-50 text-center">
        <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-loose">
          By continuing, you agree to ZenCourt's <br/>
          <span className="text-brand-dark underline cursor-pointer">Terms</span> & <span className="text-brand-dark underline cursor-pointer">Privacy Policy</span>
        </p>
      </div>
      <div id="recaptcha-container"></div>
    </div>
  );
};

export default Login;
