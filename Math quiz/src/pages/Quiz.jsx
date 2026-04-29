import React, { useState, useEffect } from "react";
import { questionsData } from "../data/questions";

const Quiz = ({ level, onBack }) => {
  const [timeLeft, setTimeLeft] = useState(level.time * 60);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [questions] = useState(() => [...questionsData[level.id]].sort(() => 0.5 - Math.random()).slice(0, 20));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(prev => prev > 0 ? prev - 1 : 0), 1000);
    if (timeLeft === 0 || current >= 20) clearInterval(timer);
    return () => clearInterval(timer);
  }, [timeLeft, current]);

  if (timeLeft === 0 || current >= 20) {
    return (
      <div className="h-screen bg-black text-white flex flex-col items-center justify-center p-4">
        <div className="border border-yellow-500 p-10 rounded-xl text-center shadow-2xl">
          <h2 className="text-4xl font-bold text-yellow-500 mb-4 uppercase">Results</h2>
          <p className="text-6xl font-black mb-6">{score} / 20</p>
          <button onClick={onBack} className="bg-yellow-500 text-black px-8 py-2 rounded-lg font-bold">BACK</button>
        </div>
      </div>
    );
  }

  const curQ = questions[current];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center p-4 md:p-10">
      <div className="w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-4 bg-black/50 border-b border-zinc-800 flex justify-between items-center text-sm">
          <span className="text-zinc-500 uppercase tracking-widest font-bold">{level.title}</span>
          <span className="text-yellow-500 font-mono text-xl">{Math.floor(timeLeft/60)}:{String(timeLeft%60).padStart(2,'0')}</span>
          <span className="text-zinc-500">{current + 1} / 20</span>
        </div>

        <div className="p-8 md:p-16 text-center">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              {curQ.text}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {curQ.a.map((opt, i) => (
              <button 
                key={i} 
                onClick={() => {
                  if(opt === curQ.correct) setScore(score + 1);
                  setCurrent(current + 1);
                }}
                className="py-4 bg-zinc-800 hover:bg-yellow-600 hover:text-black rounded-xl text-xl font-bold transition-all duration-200 border border-zinc-700 shadow-md"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="h-1 bg-zinc-800 w-full">
          <div className="h-full bg-yellow-500 transition-all duration-300" style={{width: `${((current+1)/20)*100}%`}}></div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;