import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Trophy, Calendar, Users, MapPin } from 'lucide-react';
import tournament1 from '../assets/tournament-1.svg';
import tournament2 from '../assets/tournament-2.svg';
import tournament3 from '../assets/tournament-3.svg';
import tournament4 from '../assets/tournament-4.svg';
import tournament5 from '../assets/tournament-5.svg';

const Tournaments = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (tournamentName) => {
    if (!user) {
      navigate('/login');
      return;
    }
    alert(`You are now registered for ${tournamentName}!`);
  };

  const tournaments = [
    {
      id: 1,
      name: "HSR Summer Smash 2026",
      date: "June 15-17, 2026",
      type: "Open Singles",
      status: "Registration Open",
      prize: "₹50,000",
      attendees: 84,
      image: tournament1,
      description: "Weekend showdown with pro-level singles matches, live DJ, and fan activities."
    },
    {
      id: 2,
      name: "Corporate Pickleball League",
      date: "July 02, 2026",
      type: "Team Doubles",
      status: "Filling Fast",
      prize: "₹1,00,000",
      attendees: 64,
      image: tournament2,
      description: "Midweek corporate battle with mixed doubles, networking, and team socials."
    },
    {
      id: 3,
      name: "Weekend Fun Rally",
      date: "July 10-11, 2026",
      type: "Mixed Doubles",
      status: "Open Now",
      prize: "₹35,000",
      attendees: 52,
      image: tournament3,
      description: "Saturday and Sunday festival courts, skills challenge, and player lounges."
    },
    {
      id: 4,
      name: "Afterwork Smash Night",
      date: "June 28, 2026",
      type: "Singles Night",
      status: "Register Today",
      prize: "₹12,500",
      attendees: 38,
      image: tournament4,
      description: "Weekday evening event with lively music, food partners and casual matchups."
    },
    {
      id: 5,
      name: "Sunday Social Doubles",
      date: "July 06, 2026",
      type: "Social Doubles",
      status: "Limited Seats",
      prize: "₹20,000",
      attendees: 46,
      image: tournament5,
      description: "Sunday fun day for players of all levels with photo booths and prizes."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] items-start mb-12">
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-black text-brand-dark dark:text-white tracking-tight">Zen Court Tournament Lineup</h1>
            <p className="max-w-2xl text-gray-600 dark:text-gray-300 text-lg leading-8">
              Choose from beginner-friendly cups, weekend championships, family doubles, and corporate leagues—all designed to fit mobile-friendly tournament pages with strong visual impact.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {tournaments.map(tournament => (
              <div key={tournament.id} className="group rounded-4xl overflow-hidden bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl transition-shadow">
                <div className="relative h-56 overflow-hidden">
                  <img src={tournament.image} alt={tournament.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-5 top-5 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-black/60 text-white px-3 py-1 text-xs font-black uppercase tracking-[0.2em]">{tournament.status}</span>
                    <span className="rounded-full bg-brand-primary/95 text-brand-dark px-3 py-1 text-xs font-black uppercase tracking-[0.2em]">{tournament.type}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h2 className="text-xl font-black text-brand-dark dark:text-white">{tournament.name}</h2>
                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{tournament.description}</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 text-sm text-gray-600 dark:text-gray-300">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-brand-primary" />
                      <span>{tournament.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} className="text-brand-primary" />
                      <span>{tournament.attendees} players</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <MapPin size={16} className="text-brand-primary" />
                      <span>ZenCourt HSR</span>
                    </div>
                    <span className="text-lg font-black text-brand-dark dark:text-white">{tournament.prize}</span>
                  </div>
                  <button onClick={() => handleRegister(tournament.name)} className="w-full rounded-3xl bg-brand-primary px-5 py-3 text-sm font-black uppercase tracking-[0.2em] text-brand-dark transition hover:bg-brand-primary/90">
                    Register
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tournaments;
