'use client';

import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { UserPlus, ArrowRight } from 'lucide-react';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentClass, setStudentClass] = useState(''); // 🎯 Added state for Pakistani Class system
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    if (!studentClass) {
      setError('Please select your academic class dimension.');
      return;
    }

    setLoading(true);

    try {
      // 🚀 Backend Register API ko hit kiya content context parameters ke sath
      const { data } = await axios.post('/api/auth/register', { 
        name, 
        email, 
        password, 
        studentClass // 👈 Class database sync ke liye bhej di
      });
      
      setSuccess(data.message || 'Account created successfully! Redirecting...');
      
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-fuchsia-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs mb-4">
            <UserPlus size={14} />
            Join the Matrix Arena
          </div>
          <h2 className="text-3xl font-black text-white">Create Account</h2>
          <p className="text-slate-400 text-sm mt-2">Get ready to challenge the Gemini Math AI</p>
        </div>

        {/* Messages */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-2xl text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-6 p-4 bg-green-500/10 border border-green-500/20 text-green-400 text-sm rounded-2xl text-center">
            {success}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleRegister} className="space-y-5">
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500 transition-all duration-300 text-sm"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500 transition-all duration-300 text-sm"
              placeholder="name@example.com"
              required
            />
          </div>

          {/* 🎯 New Feature: Class Selection Dropdown Grid */}
          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Mathematics Syllabus Dimension</label>
            <select
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-[#0c1024] text-white focus:outline-none focus:border-fuchsia-500 transition-all duration-300 text-sm appearance-none cursor-pointer"
              required
            >
              <option value="" className="text-slate-500">Choose Academic Class</option>
              <option value="9th">Class 9 (Matriculation - PCTB/Sindh/Federal)</option>
              <option value="10th">Class 10 (Matriculation - PCTB/Sindh/Federal)</option>
              <option value="11th">Class 11 (Intermediate HSSC Part-I / FSc / ICS)</option>
              <option value="12th">Class 12 (Intermediate HSSC Part-II / FSc / ICS)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 text-sm font-medium mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500 transition-all duration-300 text-sm"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-purple-500 text-white font-semibold text-sm hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 disabled:pointer-events-none mt-8 shadow-lg shadow-fuchsia-500/20"
          >
            {loading ? 'Creating Account...' : 'Register to Arena'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>

        <div className="text-center mt-6">
          <p className="text-slate-500 text-xs">
            Already have an account? <span className="text-fuchsia-400 hover:underline cursor-pointer" onClick={() => router.push('/login')}>Login here</span>
          </p>
        </div>
      </div>
    </div>
  );
}