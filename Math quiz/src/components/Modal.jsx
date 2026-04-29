import React from "react";

const Modal = ({ open, setOpen, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-3xl p-8 max-w-md w-full relative shadow-2xl">
        <button 
          onClick={() => setOpen(false)} 
          className="absolute top-4 right-4 text-3xl font-bold hover:text-red-500 transition"
        >
          &times;
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;