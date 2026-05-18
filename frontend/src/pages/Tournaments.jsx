import React from 'react';
import { Trophy, Calendar, Users, MapPin, ChevronRight, Zap } from 'lucide-react';

const Tournaments = () => {
  const tournaments = [
    {
      id: 1,
      name: "HSR Summer Smash 2026",
      date: "June 15-17, 2026",
      type: "Open Singles",
      status: "Registration Open",
      prize: "₹50,000",
      image: "https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      name: "Corporate Pickleball League",
      date: "July 02, 2026",
      type: "Team Doubles",
      status: "Filling Fast",
      prize: "₹1,00,000",
      image: "https://images.unsplash.com/photo-1622227432807-91eb59a3ea48?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Trophy className="text-brand-yellow" size={32} />
            <span className="text-xs font-black text-brand-yellow uppercase tracking-[0.3em]">Official Circuit</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-brand-dark dark:text-white tracking-tighter">Tournaments</h1>
        </div>
        <p className="text-gray-400 font-bold max-w-xs text-sm">Compete with the best players in Bangalore and win massive prizes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {tournaments.map(tournament => (
          <div key={tournament.id} className="bg-white dark:bg-gray-900 rounded-[3rem] overflow-hidden shadow-xl border border-gray-100 dark:border-gray-800 group hover:shadow-2xl transition-all duration-500">
            <div className="relative h-64">
              <img src={tournament.image} alt={tournament.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-6 right-6 bg-brand-primary text-brand-dark px-4 py-1 rounded-full font-black text-[10px] uppercase tracking-widest shadow-lg">
                {tournament.status}
              </div>
            </div>
            <div className="p-10 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black text-brand-dark dark:text-white mb-1 tracking-tight">{tournament.name}</h3>
                  <p className="text-brand-primary font-bold text-sm uppercase tracking-widest">{tournament.type}</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Prize Pool</span>
                  <span className="text-2xl font-black text-brand-dark dark:text-white">{tournament.prize}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 py-6 border-y border-gray-50 dark:border-gray-800">
                <div className="flex items-center gap-3">
                  <Calendar className="text-gray-400" size={18} />
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-400">{tournament.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-gray-400" size={18} />
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-400">ZenCourt HSR</span>
                </div>
              </div>

              <button className="w-full bg-brand-dark dark:bg-brand-primary text-white dark:text-brand-dark py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 group-hover:gap-5 transition-all shadow-xl shadow-emerald-500/10">
                Register Team
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Leaderboard Teaser */}
      <div className="mt-24 bg-brand-primary p-12 rounded-[4rem] text-brand-dark flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-4xl font-black tracking-tighter leading-none">Global Rankings</h2>
          <p className="font-bold opacity-70">See where you stand among 1,200+ players.</p>
        </div>
        <div className="flex -space-x-4">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="w-16 h-16 rounded-full border-4 border-brand-primary bg-brand-dark flex items-center justify-center text-white font-black overflow-hidden">
              <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
            </div>
          ))}
          <div className="w-16 h-16 rounded-full border-4 border-brand-primary bg-brand-dark flex items-center justify-center text-white font-black">
            +1k
          </div>
        </div>
        <button className="bg-brand-dark text-white px-10 py-5 rounded-2xl font-black hover:scale-105 transition-all">
          View Leaderboard
        </button>
      </div>
    </div>
  );
};

export default Tournaments;
