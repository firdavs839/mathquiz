import React from "react";

const Timer = ({ time }) => {
  const min = Math.floor(time / 60);
  const sec = time % 60;
  return (
    <div className="bg-black border-2 border-red-600 text-red-500 font-mono text-3xl px-6 py-2 rounded-lg shadow-[0_0_15px_red]">
      {min}:{sec < 10 ? "0" : ""}{sec}
    </div>
  );
};

export default Timer;