import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Star, TrendingUp, Search, User } from 'lucide-react';

const Ranking = () => {
  const [players, setPlayers] = useState([
    { id: 1, name: 'Arjun Reddy', points: 1240, wins: 24, matches: 30, rank: 1, level: 'Pro' },
    { id: 2, name: 'Sania M.', points: 1150, wins: 20, matches: 25, rank: 2, level: 'Pro' },
    { id: 3, name: 'Rahul V.', points: 980, wins: 18, matches: 22, rank: 3, level: 'Advanced' },
    { id: 4, name: 'Priya Sharma', points: 840, wins: 15, matches: 20, rank: 4, level: 'Advanced' },
    { id: 5, name: 'Karthik S.', points: 720, wins: 12, matches: 18, rank: 5, level: 'Intermediate' },
    { id: 6, name: 'Sneha L.', points: 610, wins: 10, matches: 15, rank: 6, level: 'Intermediate' },
  ]);

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 bg-brand-yellow/10 text-brand-yellow px-4 py-1.5 rounded-full border border-brand-yellow/20">
          <Star size={14} className="fill-brand-yellow" />
          <span className="text-[10px] font-black uppercase tracking-widest">Global Leaderboard</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-brand-dark dark:text-white tracking-tighter">Player Rankings</h1>
        <p className="text-gray-400 font-bold max-w-md mx-auto">Win matches to earn Zen Points and climb the ranks in HSR Layout.</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 items-end">
        {/* Rank 2 */}
        <div className="order-2 md:order-1 bg-white dark:bg-gray-900 p-8 rounded-[3rem] text-center shadow-xl border border-gray-100 dark:border-gray-800 relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-gray-200 rounded-2xl flex items-center justify-center font-black text-brand-dark shadow-lg">2</div>
          <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-3xl mx-auto mb-6 flex items-center justify-center overflow-hidden">
             <img src="https://i.pravatar.cc/150?u=2" alt="p2" />
          </div>
          <h3 className="font-black text-xl text-brand-dark dark:text-white mb-1">{players[1].name}</h3>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{players[1].points} pts</span>
        </div>

        {/* Rank 1 */}
        <div className="order-1 md:order-2 bg-brand-dark p-10 rounded-[4rem] text-center shadow-2xl relative scale-110 border-4 border-brand-yellow/20">
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-brand-yellow rounded-2xl flex items-center justify-center shadow-xl shadow-amber-500/40">
            <Trophy className="text-brand-dark" size={32} />
          </div>
          <div className="w-24 h-24 bg-white/10 rounded-4xl mx-auto mb-6 flex items-center justify-center overflow-hidden border-4 border-brand-yellow">
             <img src="https://i.pravatar.cc/150?u=1" alt="p1" />
          </div>
          <h3 className="font-black text-2xl text-white mb-1">{players[0].name}</h3>
          <span className="text-xs font-black text-brand-yellow uppercase tracking-widest">{players[0].points} pts</span>
          <div className="mt-6 inline-block bg-brand-yellow text-brand-dark px-4 py-1 rounded-full font-black text-[10px] uppercase tracking-widest">Champion</div>
        </div>

        {/* Rank 3 */}
        <div className="order-3 bg-white dark:bg-gray-900 p-8 rounded-[3rem] text-center shadow-xl border border-gray-100 dark:border-gray-800 relative">
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center font-black text-amber-700 shadow-lg">3</div>
          <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-3xl mx-auto mb-6 flex items-center justify-center overflow-hidden">
             <img src="https://i.pravatar.cc/150?u=3" alt="p3" />
          </div>
          <h3 className="font-black text-xl text-brand-dark dark:text-white mb-1">{players[2].name}</h3>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{players[2].points} pts</span>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white dark:bg-gray-900 rounded-[3rem] shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-8 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-black text-brand-dark dark:text-white">Active Circuit</h2>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input type="text" placeholder="Search player..." className="bg-gray-50 dark:bg-gray-800/50 pl-10 pr-6 py-2 rounded-xl text-xs font-bold focus:ring-2 ring-brand-primary outline-none" />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/30 text-left">
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Rank</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">Player</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Wins</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Zen Points</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Skill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {players.map((player) => (
                <tr key={player.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors group">
                  <td className="px-8 py-6">
                    <span className={`font-black ${player.rank <= 3 ? 'text-brand-primary' : 'text-gray-400'}`}>
                      #{player.rank}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center overflow-hidden">
                         <img src={`https://i.pravatar.cc/150?u=${player.id}`} alt="avatar" />
                      </div>
                      <span className="font-black text-brand-dark dark:text-white">{player.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-center font-bold text-gray-600 dark:text-gray-400">{player.wins}</td>
                  <td className="px-8 py-6 text-center font-black text-brand-dark dark:text-white">{player.points}</td>
                  <td className="px-8 py-6 text-right">
                    <span className="text-[10px] font-black bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 px-3 py-1 rounded-full uppercase tracking-widest">
                      {player.level}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Ranking;
