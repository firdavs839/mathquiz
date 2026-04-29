import React, { useState } from "react";
import Button from "../components/Button";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === "admin@gmail.com" && pass === "admin123") onLogin();
    else alert("Access Denied!");
  };

  return (
    <div className="h-screen bg-gray-950 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-gray-900 border border-yellow-500 p-12 rounded-2rem shadow-2xl">
        <h1 className="text-yellow-500 text-3xl font-black mb-8 text-center tracking-tighter">ADMIN LOGIN</h1>
        <input className="block w-full mb-4 p-4 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 ring-yellow-500" placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input className="block w-full mb-6 p-4 bg-gray-800 text-white rounded-lg outline-none focus:ring-2 ring-yellow-500" type="password" placeholder="Password" onChange={e => setPass(e.target.value)} />
        <Button onClick={() => {}}>SIGN IN</Button>
      </form>
    </div>
  );
};

export default Login;