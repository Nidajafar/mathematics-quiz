'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, ArrowLeft, Trophy, Timer, CheckCircle, XCircle } from 'lucide-react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

export default function DailyChallenge() {
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(true);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameState, setGameState] = useState('LOCK_CHECK'); 
  const [showResult, setShowResult] = useState(false); // New state for showing result screen

  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('math_game_user');
    if (userData) {
      const parsed = JSON.parse(userData);
      const resolvedId = parsed._id || parsed.id;
      setUserId(resolvedId);
      checkDailyStatus(resolvedId);
    } else {
      router.push('/login');
    }
  }, [router]);

  const checkDailyStatus = async (id) => {
    try {
      const userData = JSON.parse(localStorage.getItem('math_game_user') || '{}');
      const userClass = userData.studentClass || '9th';

      const { data } = await axios.get(`/api/auth/questions/daily?userId=${id}&studentClass=${userClass}`);
      
      if (data.hasPlayedToday) {
        setHasPlayed(true);
      } else {
        setHasPlayed(false);
        setQuestion(data.question);
      }
    } catch (err) {
      console.error("Error checking daily arena:", err);
    } finally {
      loading && setLoading(false);
    }
  };

  useEffect(() => {
    if (gameState !== 'PLAYING' || selectedAnswer || showResult) return;
    if (timeLeft === 0) {
      handleDailySubmit(null);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, gameState, selectedAnswer, showResult]);

  const handleDailySubmit = async (option) => {
    if (selectedAnswer) return;
    setSelectedAnswer(option);
    setShowResult(true); // Pehle result screen dikhao
    
    const correct = option === question?.correctAnswer;

    try {
      const { data } = await axios.post('/api/auth/questions/daily', {
        userId,
        isCorrect: correct,
        points: question.points
      });

      const userData = JSON.parse(localStorage.getItem('math_game_user') || '{}');
      userData.totalPoints = data.totalPoints;
      localStorage.setItem('math_game_user', JSON.stringify(userData));
    } catch (err) {
      console.error("Failed to sync daily status:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050816] flex flex-col items-center justify-center text-white gap-4">
        <div className="w-12 h-12 border-4 border-fuchsia-500/20 border-t-fuchsia-500 rounded-full animate-spin"></div>
        <p className="text-slate-400 text-xs tracking-widest uppercase animate-pulse">Loading Today's Challenge...</p>
      </div>
    );
  }

  // SCREEN A: Locked Screen (Jab bacha already khel chuka ho pehle se)
  if (hasPlayed && !showResult) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center shadow-2xl relative">
          <div className="w-16 h-16 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 mx-auto mb-6">
            <Calendar size={32} />
          </div>
          <h2 className="text-3xl font-black text-white">Daily Arena Locked</h2>
          <p className="text-slate-400 text-sm mt-2 mb-8">
            Great job! You have already completed today's high stakes math challenge. Come back tomorrow for a brand new global puzzle! 🎉
          </p>
          <button
            onClick={() => router.push('/game')}
            className="w-full py-4 rounded-xl bg-white/5 border border-white/10 text-slate-300 font-medium text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // NEW SCREEN D: Result/Feedback Screen (Submission ke foran baad yeh dikhegi)
  if (showResult) {
    const isCorrect = selectedAnswer === question?.correctAnswer;
    return (
      <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center shadow-2xl">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
            {isCorrect ? <CheckCircle size={36} /> : <XCircle size={36} />}
          </div>
          <h2 className="text-3xl font-black">{isCorrect ? 'Correct Answer!' : 'Time\'s Up / Incorrect'}</h2>
          
          <div className="my-6 p-4 bg-white/5 border border-white/10 rounded-xl text-left">
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Your Answer:</p>
            <p className="text-sm font-medium mb-4 text-slate-200">{selectedAnswer || "No answer selected (Timeout)"}</p>
            
            <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">Correct Answer:</p>
            <p className="text-sm font-bold text-green-400">{question?.correctAnswer}</p>
          </div>

          <p className="text-slate-400 text-sm mb-6">
            {isCorrect ? `Awesome job! You've earned +${question?.points} XP.` : 'Better luck tomorrow! Keep practicing.'}
          </p>

          <button
            onClick={() => {
              setHasPlayed(true);
              setShowResult(false);
              router.push('/game');
            }}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 font-bold text-sm hover:opacity-90 transition-all text-white shadow-md cursor-pointer"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // SCREEN B: Main Entry Screen
  if (gameState === 'LOCK_CHECK' && !hasPlayed) {
    return (
      <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-fuchsia-500 flex items-center justify-center text-white mx-auto mb-6 shadow-lg shadow-fuchsia-500/20">
            <Trophy size={28} />
          </div>
          <h2 className="text-3xl font-black text-white">Daily Quiz Ready!</h2>
          <p className="text-slate-400 text-sm mt-2 mb-6">
            High Stakes Battle: Answer correctly to score a massive <span className="text-fuchsia-400 font-bold">+{question?.points} XP</span>. You only get one try today!
          </p>
          <button
            onClick={() => setGameState('PLAYING')}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-500 to-fuchsia-500 font-bold text-sm hover:opacity-90 transition-all mb-4 text-white shadow-md cursor-pointer"
          >
            Start Challenge (60s Timer)
          </button>
          <button
            onClick={() => router.push('/game')}
            className="w-full py-3 text-slate-400 hover:text-white transition-all cursor-pointer text-sm font-medium"
          >
            Not Now, Go Back
          </button>
        </div>
      </div>
    );
  }

  // SCREEN C: Active Match View
  if (gameState === 'PLAYING') {
    return (
      <div className="min-h-screen bg-[#050816] text-white px-6 py-12 flex items-center justify-center">
        <div className="w-full max-w-2xl">
          <div className="flex justify-between items-center mb-8 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 backdrop-blur-md">
            <span className="text-xs font-bold text-fuchsia-400 tracking-widest uppercase">🎯 TODAY'S PUZZLE</span>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border font-mono text-sm ${timeLeft <= 15 ? 'bg-red-500/10 border-red-500/30 text-red-400 animate-pulse' : 'bg-white/5 text-purple-300'}`}>
              <Timer size={16} /> {timeLeft}s
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 mb-8 relative backdrop-blur-xl">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-purple-500 to-fuchsia-500"></div>
            <div className="text-xl md:text-2xl font-semibold leading-relaxed text-slate-100 markdown-math-container">
              <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                {String(question?.questionText || '')}
              </ReactMarkdown>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {question?.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              return (
                <button
                  key={index}
                  onClick={() => handleDailySubmit(option)}
                  disabled={selectedAnswer !== null}
                  className={`w-full py-5 px-6 rounded-2xl border text-left font-medium transition-all duration-300 cursor-pointer ${
                    isSelected 
                      ? 'bg-fuchsia-500/20 border-fuchsia-500 text-white' 
                      : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {String(option || '')}
                  </ReactMarkdown>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
}