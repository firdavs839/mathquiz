import React from "react";

const Button = ({ children, onClick, color = "bg-yellow-500" }) => (
  <button 
    onClick={onClick}
    className={`${color} text-black font-bold py-3 px-8 rounded-xl hover:scale-105 transition-transform shadow-lg active:scale-95`}
  >
    {children}
  </button>
);

export default Button;