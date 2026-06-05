'use client';
import React from 'react';
import { RefreshCw, Home, Smile } from 'lucide-react';

export default function GameOverScreen({ score, router, handleRestart }) {
  return (
    <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center shadow-2xl">
      <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 mx-auto mb-6">
        <Smile size="{32}"/>
      </div>
      <h2 className="text-3xl font-black text-white">Good Try! 👍</h2>
      <p className="text-slate-400 text-sm mt-2 mb-8">
        Time ran out or the answer was tricky. Don't worry, every mistake makes you smarter!
      </p>

      <div className="bg-white/5 border border-white/5 rounded-2xl p-6 mb-8">
        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">Points Collected This Run</p>
        <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500 mt-2">
          +{score} XP
        </h3>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => router.push('/game')}
          className="flex-1 py-4 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-medium text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Home size="{14}"/> Exit to Hub
        </button>
        <button
          onClick={handleRestart}
          className="flex-1 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white font-bold text-sm shadow-lg shadow-purple-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw size="{14}"/> Play Again
        </button>
      </div>
    </div>
  );
}


