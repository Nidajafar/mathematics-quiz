'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Brain, Flame, Rocket, Trophy } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0f24] text-white flex flex-col justify-center items-center px-6 relative overflow-hidden">
      
      {/* Dynamic Playful Glows */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-indigo-500/20 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-3xl text-center relative z-10 space-y-6 md:space-y-8">
        
        {/* Friendly Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wide animate-bounce">
          <Flame size={14} className="text-orange-400 fill-orange-400" />
          The Fun Way to Master Maths!
        </div>

        {/* Catchy & Big Friendly Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight">
          Don't Just Learn. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
            Crush the Quiz!
          </span>
        </h1>

        {/* Student Target Subtitle */}
        <p className="text-slate-300 text-base md:text-xl max-w-xl mx-auto leading-relaxed font-medium">
          Say goodbye to boring textbooks! Choose your class (9th - 12th), unlock daily streaks, beat the clock, and climb the leaderboard with our AI-powered gamified math arena. 🚀
        </p>

        {/* Feature Pill Tags for Students */}
        <div className="flex flex-wrap gap-3 justify-center items-center max-w-lg mx-auto pt-2">
          <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-medium text-cyan-300 flex items-center gap-1.5">
            <Brain size={14} /> Smart AI Hints
          </span>
          <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-medium text-pink-300 flex items-center gap-1.5">
            <Trophy size={14} /> Global Ranks
          </span>
          <span className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-medium text-purple-300 flex items-center gap-1.5">
            <Rocket size={14} /> 100% syllabus Based
          </span>
        </div>

        {/* Action Call Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
          <button
            onClick={() => router.push('/login')}
            className="w-full sm:w-auto px-10 py-4.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white font-extrabold text-base shadow-xl shadow-purple-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            Start Playing Now
            <Rocket size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          
          <button
            onClick={() => router.push('/register')}
            className="w-full sm:w-auto px-8 py-4.5 rounded-2xl bg-white/5 border border-white/10 text-slate-200 font-bold text-sm hover:bg-white/10 hover:border-cyan-500/30 transition-all cursor-pointer"
          >
            Create Free Student Account
          </button>
        </div>

      </div>
    </div>
  );
}
