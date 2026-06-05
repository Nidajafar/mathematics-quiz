'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Brain, Trophy, Calendar, LogOut, ShieldCheck, Swords, Zap } from 'lucide-react';
import axios from 'axios';

export default function GameDashboard() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // 1. Client-side storage se token aur base payload check karein
    const token = localStorage.getItem('math_game_token');
    const userData = localStorage.getItem('math_game_user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    setUser(parsedUser); // Pehle immediate screen layout ke liye local data load karein

    // 2. 🚀 LIVE CORE SYNC: Real-time database query se updated totalPoints pull karein
    const syncFreshProfile = async () => {
      try {
        const currentUserId = parsedUser._id || parsedUser.id;
        const { data } = await axios.get(`/api/auth/profile?id=${currentUserId}`);
        if (data?.user) {
          setUser(data.user);
          localStorage.setItem('math_game_user', JSON.stringify(data.user));
        }
      } catch (err) {
        console.warn("Live score sync failed, rendering local state backup balance.", err);
      }
    };

    syncFreshProfile();
  }, [router]);

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center text-slate-400 text-sm">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-purple-500/10 border-t-purple-500 rounded-full animate-spin"></div>
          <p className="tracking-[0.2em] font-bold uppercase text-[10px] text-purple-400 animate-pulse">Syncing Player Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 md:px-12 py-12 relative overflow-hidden">
      {/* Dynamic Glowing Ambient Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fuchsia-600/5 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-20 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Top Navbar Row */}
        <div className="flex justify-between items-center mb-12 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-3xl font-black tracking-wider bg-gradient-to-r from-white via-purple-200 to-fuchsia-400 bg-clip-text text-transparent">
              MATH.AI
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-ping" />
              <p className="text-slate-400 text-xs font-semibold">
                Welcome back, <span className="text-fuchsia-400 font-black uppercase tracking-wide">{user.name}</span>
              </p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/30 text-xs font-bold transition-all relative z-20 cursor-pointer"
          >
            <LogOut size={14} />
            Logout Account
          </button>
        </div>

        {/* User Stats Grid Layout */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mb-16">
          {/* Total Score Metric */}
          <div className="bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden group shadow-lg">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-fuchsia-500"></div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-all duration-300">
              <Trophy size={22} />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Total Experience Balance</p>
              <h3 className="text-2xl font-black mt-0.5 text-white bg-gradient-to-r from-white to-slate-300 bg-clip-text">
                {user.totalPoints ?? 0} <span className="text-xs text-fuchsia-400 font-black tracking-widest uppercase ml-1">XP</span>
              </h3>
            </div>
          </div>

          {/* Active Rank Verification */}
          <div className="bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden group shadow-lg">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-fuchsia-500 to-pink-500"></div>
            <div className="w-12 h-12 rounded-xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 group-hover:scale-110 transition-all duration-300">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-wider">Current Syllabus Sequence</p>
              <h3 className="text-xl font-black mt-1 text-purple-300 uppercase tracking-wide">
                Class {user.studentClass || '9th'}
              </h3>
            </div>
          </div>
        </div>

        {/* Game Modes Selection Section */}
        <div className="flex items-center gap-2 mb-6">
          <Swords size={20} className="text-fuchsia-400 animate-pulse" />
          <h2 className="text-xl font-black tracking-wide text-slate-200 uppercase text-sm">Select Your Target Arena</h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Card A: Infinite Mode */}
          <div 
            onClick={() => router.push('/game/infinite')}
            className="group relative bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-[2rem] p-8 hover:-translate-y-2 hover:border-purple-500/30 hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] transition-all duration-500 overflow-hidden cursor-pointer active:scale-[0.99]"
          >
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all duration-500"></div>
            
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 group-hover:bg-purple-500/20 transition-all duration-300 shadow-md">
              <Brain size={26} />
            </div>
            <h3 className="text-2xl font-black tracking-tight mb-2 text-white">AI Infinite Mode</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-8 font-medium">
              Launch endless mathematics practice loops calibrated dynamically by our intelligent engine. Best mode to test speed and break your records!
            </p>
            <button 
              className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-bold text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer group-hover:bg-purple-600 group-hover:text-white group-hover:border-transparent shadow-md"
            >
              Enter Infinite Mode
            </button>
          </div>

          {/* Card B: Daily Challenge */}
          <div 
            onClick={() => router.push('/game/daily')}
            className="group relative bg-gradient-to-b from-white/5 to-transparent border border-white/10 rounded-[2rem] p-8 hover:-translate-y-2 hover:border-fuchsia-500/30 hover:shadow-[0_0_40px_rgba(217,70,239,0.15)] transition-all duration-500 overflow-hidden cursor-pointer active:scale-[0.99]"
          >
            <div className="absolute -right-16 -top-16 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-2xl group-hover:bg-fuchsia-500/20 transition-all duration-500"></div>
            
            <div className="w-14 h-14 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 mb-6 group-hover:scale-110 group-hover:bg-fuchsia-500/20 transition-all duration-300 shadow-md">
              <Calendar size={26} />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-2xl font-black tracking-tight text-white">Daily Arena</h3>
              <span className="flex items-center gap-0.5 text-[9px] font-black tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md animate-pulse">
                <Zap size={10} /> HIGH STAKES
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed mb-8 font-medium">
              One critical daily question, customized to your syllabus. Get only one shot every 24 hours to secure massive score bonuses!
            </p>
            <button 
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 font-bold text-xs tracking-wider uppercase text-white shadow-lg shadow-purple-500/10 hover:shadow-fuchsia-500/30 transition-all duration-300 cursor-pointer"
            >
              Start Daily Match
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}