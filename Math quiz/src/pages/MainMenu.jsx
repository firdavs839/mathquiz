import React from "react";

const levels = [
  { id: 'easy', title: 'OSON', time: 10, color: 'from-green-500 to-green-800' },
  { id: 'medium', title: 'O\'RTACHA', time: 20, color: 'from-blue-500 to-blue-800' },
  { id: 'hard', title: 'QIYIN', time: 30, color: 'from-red-500 to-red-800' }
];

const MainMenu = ({ onSelect }) => (
  <div className="min-h-screen bg-black p-12">
    <h1 className="text-5xl font-black text-center text-white mb-16">VIP MATH SYSTEM</h1>
    <div className="flex flex-wrap justify-center gap-8">
      {levels.map(l => (
        <div 
          key={l.id} 
          onClick={() => onSelect(l)}
          className={`w-72 p-8 rounded-[3rem] bg-linear-to-br ${l.color} text-white shadow-2xl cursor-pointer hover:-translate-y-4 transition-all`}
        >
          <h2 className="text-2xl font-bold mb-2">{l.title}</h2>
          <p className="opacity-80 mb-6 font-medium">{l.time} Minut | 20 Misol</p>
          <div className="bg-white/20 text-center py-2 rounded-full font-bold">START CHALLENGE</div>
        </div>
      ))}
    </div>
  </div>
);

export default MainMenu;