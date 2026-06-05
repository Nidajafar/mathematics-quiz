'use client';

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Timer, Trophy, Layers, Home, LogOut, Swords, AlertTriangle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

// Sub-components 🚀
import GameSetup from '@/app/components/game/GameSetup';
import GameOverScreen from '@/app/components/game/GameOverScreen';

const CHAPTERS_DATA = {
  '9th': ['Matrices and Determinants', 'Logarithms', 'Algebraic Expressions and Algebraic Formulas', 'Linear Equations and Inequalities'],
  '10th': ['Quadratic Equations', 'Theory of Quadratic Equations', 'Variations', 'Partial Fractions'],
  '11th': ['Number Systems', 'Sets, Functions and Groups', 'Matrices and Determinants', 'Quadratic Equations'],
  '12th': ['Functions and Limits', 'Differentiation', 'Integration', 'Introduction to Analytic Geometry']
};

export default function InfiniteArena() {
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false); // 🚀 Custom Gaming Quit Modal
  
  const [userId, setUserId] = useState('');
  const [userClass, setUserClass] = useState('9th');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');

  const router = useRouter();

  useEffect(() => {
    const userData = localStorage.getItem('math_game_user');
    if (userData) {
      const parsed = JSON.parse(userData);
      if (parsed.studentClass) {
        setUserClass(parsed.studentClass);
        setSelectedChapter(CHAPTERS_DATA[parsed.studentClass][0]);
      }
      if (parsed._id) setUserId(parsed._id);
    }
  }, []);

  const fetchAIQuestion = useCallback(async (currentScore = score) => {
    setLoading(true);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setTimeLeft(90);

    try {
      const { data } = await axios.post('/api/auth/questions/generate', { 
        difficulty, studentClass: userClass, chapterName: selectedChapter
      });
      setQuestion(data.question);
    } catch (err) {
      console.error("Error fetching question:", err);
    } finally {
      setLoading(false);
    }
  }, [difficulty, userClass, selectedChapter, score]);

  const handleStartGame = () => {
    setGameStarted(true);
    setScore(0);
    setGameOver(false);
    fetchAIQuestion(0);
  };

  useEffect(() => {
    if (!gameStarted || loading || gameOver || selectedAnswer) return;
    if (timeLeft === 0) { setGameOver(true); return; }

    const timerInside = setInterval(() => { setTimeLeft((prev) => prev - 1); }, 1000);
    return () => clearInterval(timerInside);
  }, [timeLeft, loading, gameOver, selectedAnswer, gameStarted]);

  const handleAnswerClick = async (option) => {
    if (selectedAnswer) return;
    setSelectedAnswer(option);
    const correct = option === question.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      const addedPoints = question.points || 20;
      const updatedScore = score + addedPoints;
      setScore(updatedScore);

      try {
        const currentUserId = userId || JSON.parse(localStorage.getItem('math_game_user') || '{}')._id || JSON.parse(localStorage.getItem('math_game_user') || '{}').id;

        const { data } = await axios.post('/api/auth/update-score', { 
          userId: currentUserId, 
          pointsToAdd: addedPoints 
        });
        
        if (data && data.totalPoints !== undefined) {
          const userData = JSON.parse(localStorage.getItem('math_game_user') || '{}');
          userData.totalPoints = data.totalPoints;
          localStorage.setItem('math_game_user', JSON.stringify(userData));
        }
      } catch (err) {
        console.error("Database sync failed:", err);
      }

      setTimeout(() => { fetchAIQuestion(updatedScore); }, 2000);
    } else {
      setTimeout(() => { setGameOver(true); }, 1500);
    }
  };

  // 🏠 SCREEN A: Game Setup View
  if (!gameStarted && !gameOver) {
    return (
      <div className="min-h-screen bg-[#050816] px-6 py-12 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Floating Ambient Light Elements */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        {/* Top Floating Dashboard Back Arrow */}
        <div className="w-full max-w-xl mb-6 flex justify-start z-20">
          <button 
            onClick={() => router.push('/game')}
            className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white hover:bg-white/10 transition-all bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl backdrop-blur-md cursor-pointer"
          >
            <Home size={14} /> Leave Arena
          </button>
        </div>

        <GameSetup 
          userClass={userClass} CHAPTERS_DATA={CHAPTERS_DATA} selectedChapter={selectedChapter}
          setSelectedChapter={setSelectedChapter} difficulty={difficulty} setDifficulty={setDifficulty} handleStartGame={handleStartGame}
        />
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center px-6">
        <GameOverScreen score={score} router={router} handleRestart={() => { setGameStarted(false); setGameOver(false); }} />
      </div>
    );
  }

  if (loading && !selectedAnswer) {
    return (
      <div className="min-h-screen bg-[#050816] flex flex-col items-center justify-center text-white gap-4">
        <div className="w-14 h-14 border-4 border-fuchsia-500/10 border-t-fuchsia-500 rounded-full animate-spin"></div>
        <p className="text-slate-400 text-xs tracking-widest font-black uppercase animate-pulse">Summoning Next Question...</p>
      </div>
    );
  }

  // 🎮 SCREEN B: Active Match Play View
  return (
    <div className="min-h-screen bg-[#050816] text-white px-6 py-12 relative overflow-hidden flex items-center justify-center">
      {/* Decorative Gaming Orbs */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-fuchsia-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-2xl relative z-10">
        
        {/* HUD Score bar */}
        <div className="flex justify-between items-center mb-8 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-xl shadow-lg">
          <div className="flex items-center gap-4">
            {/* 🛑 Emergency Match Exit button inside HUD */}
            <button
              onClick={() => setShowExitModal(true)}
              className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all shadow-md cursor-pointer group"
              title="Quit Session"
            >
              <LogOut size={16} className="group-hover:scale-110 transition-transform" />
            </button>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 text-slate-300 text-sm font-semibold">
                <Trophy size={16} className="text-amber-400 animate-pulse" /> XP Bank: <span className="text-fuchsia-400 font-black">{score}</span>
              </div>
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest truncate max-w-[160px] md:max-w-[240px] mt-0.5">
                {selectedChapter}
              </span>
            </div>
          </div>
          
          <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-mono text-xs font-bold tracking-wide ${timeLeft <= 15 ? 'bg-red-500/20 border-red-500 text-red-400 animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'bg-[#0d1127] border-purple-500/30 text-purple-300'}`}>
            <Timer size={14} /> {timeLeft}s
          </div>
        </div>

        {/* Question View Box */}
        <div className="bg-gradient-to-b from-white/10 to-white/5 border border-white/10 rounded-[2rem] p-8 md:p-10 mb-6 relative overflow-hidden backdrop-blur-2xl shadow-xl">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-purple-500 via-fuchsia-500 to-transparent"></div>
          
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-fuchsia-400 flex items-center gap-1.5 bg-fuchsia-500/10 px-2.5 py-1 rounded-md border border-fuchsia-500/20">
              <Layers size={11} /> Class {userClass}
            </span>
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-purple-300 flex items-center gap-1">
              <Swords size={11} /> Infinite Mode
            </span>
          </div>

          <div className="text-lg md:text-xl font-bold mt-6 leading-relaxed text-slate-100 markdown-math-container">
            <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
              {String(question?.questionText || '')}
            </ReactMarkdown>
          </div>
        </div>

        {/* Options Grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {question?.options.map((option, index) => {
            let btnStyle = "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20 hover:scale-[1.01]";
            if (selectedAnswer === option) {
              btnStyle = isCorrect 
                ? "bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.2)] font-black" 
                : "bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.2)] font-black";
            } else if (selectedAnswer && option === question.correctAnswer) {
              btnStyle = "bg-green-500/20 border-green-500 text-green-400 font-black animate-pulse";
            }

            return (
              <button 
                key={index} 
                onClick={() => handleAnswerClick(option)} 
                disabled={selectedAnswer !== null} 
                className={`w-full py-4.5 px-6 rounded-2xl border text-left font-semibold text-sm transition-all duration-300 flex items-center justify-start cursor-pointer shadow-md ${btnStyle}`}
              >
                <span className="w-full block math-option-render">
                  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {String(option || '')}
                  </ReactMarkdown>
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* 🚀 CUSTOM GAMING MODAL (Replaced standard browser confirm box) */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-sm bg-[#0d1127] border border-red-500/30 rounded-3xl p-6 text-center shadow-[0_0_50px_rgba(239,68,68,0.15)]">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mx-auto mb-4">
              <AlertTriangle size={22} />
            </div>
            <h3 className="text-xl font-black text-white tracking-tight">Abandon Mission?</h3>
            <p className="text-slate-400 text-xs mt-2 mb-6 leading-relaxed">
              Are you sure you want to quit this active run? Your synchronized points will be safe, but this current streak will end!
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowExitModal(false)}
                className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-xs font-bold hover:bg-white/10 transition-all cursor-pointer"
              >
                Stay & Fight
              </button>
              <button
                onClick={() => {
                  setShowExitModal(false);
                  router.push('/game');
                }}
                className="flex-1 py-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-600 text-white text-xs font-bold shadow-md hover:opacity-90 transition-all cursor-pointer"
              >
                Quit Match
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}