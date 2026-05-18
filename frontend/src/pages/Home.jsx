import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  GraduationCap, 
  Trophy, 
  ChevronRight, 
  Zap, 
  ShieldCheck, 
  MapPin,
  Play
} from 'lucide-react';

const Home = () => {
  return (
    <div className="space-y-24 pb-20">
      {/* Dynamic Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] bg-brand-dark rounded-[4rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
        <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-brand-dark/40 to-transparent z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1622227432807-91eb59a3ea48?auto=format&fit=crop&q=80" 
          alt="Pickleball Court" 
          className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom opacity-60"
        />
        
        <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-6 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-brand-primary/20 backdrop-blur-md text-brand-primary px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.3em] mb-8 border border-brand-primary/30 animate-fade-in-down">
            <Zap size={14} className="fill-brand-primary" />
            Season 2026 Now Live
          </div>
          
          <h1 className="text-6xl md:text-9xl font-black text-white mb-8 leading-[0.85] tracking-tighter animate-fade-in">
            ZEN<span className="text-brand-primary">COURT.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-300 font-medium mb-12 max-w-2xl leading-relaxed opacity-90">
            HSR Layout's first professional-grade pickleball arena. 
            Instant booking, live matchmaking, and expert-led clinics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto px-4">
            <Link to="/book-court" className="group bg-brand-primary text-brand-dark px-12 py-6 rounded-2xl font-black text-xl hover:scale-105 transition-all shadow-[0_20px_50px_-10px_rgba(16,185,129,0.5)] flex items-center justify-center gap-3">
              Book Instant Slot
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/join-game" className="bg-white/10 backdrop-blur-xl text-white border border-white/20 px-12 py-6 rounded-2xl font-black text-xl hover:bg-white/20 transition-all flex items-center justify-center gap-3">
              <Play size={20} fill="white" />
              Watch Matches
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ActionCard 
            icon={<Calendar size={40} />}
            title="Smart Booking"
            desc="Instant slot availability and secure digital booking."
            link="/book-court"
            color="bg-brand-primary text-brand-dark shadow-emerald-500/10"
          />
          <ActionCard 
            icon={<Users size={40} />}
            title="Matchmaking"
            desc="Match with players of your exact skill level (1-4)."
            link="/join-game"
            color="bg-brand-dark text-white shadow-black/10"
          />
          <ActionCard 
            icon={<GraduationCap size={40} />}
            title="Pro Clinics"
            desc="Master techniques with HSR's certified coaches."
            link="/clinics"
            color="bg-brand-yellow text-brand-dark shadow-amber-500/10"
          />
          <ActionCard 
            icon={<Trophy size={40} />}
            title="Rankings"
            desc="Compete, win matches, and climb the local leaderboard."
            link="/dashboard"
            color="bg-blue-600 text-white shadow-blue-500/10"
          />
        </div>
      </section>

      {/* Why ZenCourt Section */}
      <section className="bg-white rounded-[4rem] p-12 md:p-24 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-20 items-center">
        <div className="flex-1 space-y-10">
          <div className="space-y-4">
            <h2 className="text-5xl font-black text-brand-dark tracking-tighter leading-tight">
              Built for <span className="text-brand-primary italic">Professionals.</span>
            </h2>
            <p className="text-gray-500 text-lg font-medium leading-relaxed">
              We've combined Silicon Valley technology with professional sports infrastructure to give you the ultimate pickleball experience in HSR Layout.
            </p>
          </div>

          <div className="space-y-6">
            <BenefitItem icon={<ShieldCheck className="text-brand-primary" />} text="Seamless OTP Login via Firebase" />
            <BenefitItem icon={<Zap className="text-brand-primary" />} text="Instant Payments with Razorpay" />
            <BenefitItem icon={<MapPin className="text-brand-primary" />} text="Centrally located in HSR Sector 2" />
          </div>

          <div className="flex gap-10 border-t border-gray-100 pt-10">
            <div>
              <span className="block text-4xl font-black text-brand-dark">06</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Plexipave Courts</span>
            </div>
            <div>
              <span className="block text-4xl font-black text-brand-dark">1.2k+</span>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Players</span>
            </div>
          </div>
        </div>

        <div className="flex-1 relative">
          <div className="aspect-square bg-brand-primary/10 rounded-[4rem] flex items-center justify-center p-12">
            <img 
              src="https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?auto=format&fit=crop&q=80" 
              alt="Coach" 
              className="rounded-[3rem] shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const ActionCard = ({ icon, title, desc, link, color }) => (
  <Link to={link} className={`p-10 rounded-[3rem] transition-all hover:-translate-y-2 shadow-2xl flex flex-col items-start gap-8 ${color}`}>
    <div className="opacity-80">{icon}</div>
    <div className="space-y-3">
      <h3 className="text-2xl font-black tracking-tight leading-none">{title}</h3>
      <p className="text-sm font-bold opacity-70 leading-relaxed">{desc}</p>
    </div>
  </Link>
);

const BenefitItem = ({ icon, text }) => (
  <div className="flex items-center gap-4 group">
    <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center group-hover:bg-brand-primary/10 transition-colors">
      {icon}
    </div>
    <span className="font-bold text-brand-dark">{text}</span>
  </div>
);

export default Home;
