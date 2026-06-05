'use client';

import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

 const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 🔥 CRITICAL BUG FIX: Naya user login hone se pehle purane user ka saara data cache se clean karein
      localStorage.clear(); 

      // Backend Login API ko hit kiya
      const { data } = await axios.post('/api/auth/login', { email, password });
      
      // Naye authenticated user ka fresh data fresh local storage slots mein save kiya
      localStorage.setItem('math_game_token', data.token);
      localStorage.setItem('math_game_user', JSON.stringify(data.user));

      // User ko game panel par redirect kar diya
      router.push('/game');
    } catch (err) {
      // Backend se aane wale error message ko pakda
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs mb-4">
            <Sparkles size={14} />
            Ready to Challenge Your Brain?
          </div>
          <h2 className="text-3xl font-black text-white">Welcome Back</h2>
          <p className="text-slate-400 text-sm mt-2">Login to compete on the AI Math leaderboard</p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-2xl text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all duration-300 text-sm"
              placeholder="name@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all duration-300 text-sm"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white font-semibold text-sm hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none mt-8 shadow-lg shadow-purple-500/20"
          >
            {loading ? 'Verifying Account...' : 'Sign In to Arena'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-slate-500 text-xs">
            Don't have an account? <span className="text-purple-400 hover:underline cursor-pointer" onClick={() => router.push('/register')}>Create one</span>
          </p>
        </div>
      </div>
    </div>
  );
}