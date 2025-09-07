import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:4000/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    const data = await res.json();
    if (data.success) navigate('/login');
    else setError(data.error || 'Signup failed');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="bg-white shadow-xl rounded-xl px-8 py-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 text-center tracking-wide">Create Account</h2>
        <form onSubmit={handleSignup} className="flex flex-col gap-4">
          <input
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold py-2 rounded-lg shadow hover:from-blue-700 hover:to-indigo-800 transition"
          >
            Signup
          </button>
        </form>
        {error && <div className="text-red-500 mt-4 text-center">{error}</div>}
        <div className="mt-6 text-center">
          <span className="text-gray-600">Already have an account? </span>
          <a href="/login" className="text-indigo-700 font-medium hover:underline">Login</a>
        </div>
      </div>
    </div>
  );
}
