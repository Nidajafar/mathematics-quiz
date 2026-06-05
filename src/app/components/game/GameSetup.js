// src/components/game/GameSetup.js
'use client';
import React from 'react';
import { ShieldAlert, ArrowRight, Swords } from 'lucide-react';

export default function GameSetup({ userClass, CHAPTERS_DATA, selectedChapter, setSelectedChapter, difficulty, setDifficulty, handleStartGame }) {
  return (
    <div className="w-full max-w-xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-3xl rounded-[2rem] p-8 md:p-10 shadow-[0_0_50px_rgba(168,85,247,0.15)] relative overflow-hidden group">
      
      {/* Background Glowing Orb Effect for Gaming Style */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-fuchsia-500/20 rounded-full blur-3xl group-hover:bg-fuchsia-500/30 transition-all duration-700"></div>
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-all duration-700"></div>

      {/* Header Section */}
      <div className="flex items-center gap-4 mb-8 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-500/20 to-fuchsia-500/20 border border-purple-500/30 flex items-center justify-center text-fuchsia-400 shadow-inner animate-pulse">
          <Swords size={26} />
        </div>
        <div>
          <span className="text-xs font-black text-fuchsia-400 uppercase tracking-[0.2em] block mb-0.5">READY FOR BATTLE?</span>
          <h2 className="text-3xl font-black tracking-tight text-white bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text">
            Setup Your Arena
          </h2>
        </div>
      </div>

      {/* Quick Info Badge */}
      <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl px-5 py-3.5 mb-8 flex items-center gap-3 relative z-10">
        <div className="w-2 h-2 rounded-full bg-green-400 animate-ping" />
        <p className="text-slate-300 text-sm font-medium">
          Targeting <span className="text-fuchsia-400 font-extrabold uppercase bg-fuchsia-500/10 px-2 py-0.5 rounded-md border border-fuchsia-500/20">{userClass} Class</span> Maths Syllabus
        </p>
      </div>

      <div className="space-y-7 relative z-10">
        {/* Dropdown: Choose Chapter */}
        <div>
          <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-3 pl-1">
            🗺️ Choose Your Mission (Chapter)
          </label>
          <div className="relative">
            <select
              value={selectedChapter}
              onChange={(e) => setSelectedChapter(e.target.value)}
              className="w-full px-5 py-4 rounded-xl border border-white/10 bg-[#0b0d19] text-slate-200 focus:outline-none focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-500/20 text-sm font-medium transition-all cursor-pointer appearance-none shadow-lg"
            >
              {CHAPTERS_DATA[userClass]?.map((ch, idx) => (
                <option key={idx} value={ch} className="bg-[#0b0d19] text-slate-300 py-3">
                  {ch}
                </option>
              ))}
            </select>
            {/* Custom elegant arrow indicator */}
            <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
              ▼
            </div>
          </div>
        </div>

        {/* Difficulty Level Multi-Toggle */}
        <div>
          <label className="block text-slate-400 text-xs font-bold uppercase tracking-widest mb-3 pl-1">
            ⚡ Select Battle Mode (Difficulty)
          </label>
          <div className="grid grid-cols-3 gap-3 bg-black/20 p-1.5 rounded-2xl border border-white/5">
            {['Easy', 'Medium', 'Hard'].map((lvl) => {
              const isActive = difficulty === lvl;
              let activeStyle = "";
              
              if (isActive && lvl === 'Easy') activeStyle = "bg-green-500/20 border-green-500/50 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.2)]";
              if (isActive && lvl === 'Medium') activeStyle = "bg-amber-500/20 border-amber-500/50 text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)]";
              if (isActive && lvl === 'Hard') activeStyle = "bg-red-500/20 border-red-500/50 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]";

              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setDifficulty(lvl)}
                  className={`py-3.5 rounded-xl border font-black text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? activeStyle 
                      : 'bg-transparent border-transparent text-slate-500 hover:text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {lvl === 'Easy' && '🟢 '}
                  {lvl === 'Medium' && '🟡 '}
                  {lvl === 'Hard' && '🔴 '}
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>

        {/* Call to Action Trigger Button */}
        <button
          onClick={handleStartGame}
          className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 font-extrabold text-sm tracking-wider uppercase shadow-[0_4px_20px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_30px_rgba(236,72,153,0.6)] hover:scale-[1.02] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2 mt-8 text-white group/btn cursor-pointer"
        >
          Launch Battle Arena 
          <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}