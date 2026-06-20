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
            <Link to="/book-court" className="group bg-white text-brand-dark border border-brand-dark/10 px-12 py-6 rounded-2xl font-black text-xl hover:bg-brand-primary hover:text-brand-white transition-all duration-300 shadow-[0_25px_70px_-25px_rgba(255,255,255,0.8)] flex items-center justify-center gap-3">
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
