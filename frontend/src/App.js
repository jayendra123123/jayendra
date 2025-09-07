import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';
import Items from './Items';
import Cart from './Cart';
import Navbar from './Navbar';
import './App.css';

function App() {
  const [dark, setDark] = useState(false);
  return (
    <div className={dark ? "dark min-h-screen flex flex-col" : "min-h-screen flex flex-col"}>
      <div className={dark
        ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 min-h-screen w-full absolute -z-10"
        : "bg-gradient-to-br from-pink-200 via-yellow-100 to-blue-200 min-h-screen w-full absolute -z-10"
      } />
      <Router>
        <Navbar />
        <div className="max-w-4xl mx-auto mt-8 flex-1 relative">
          {/* ...existing code... */}
          <Routes>
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/items" element={<Items />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/" element={<Items />} />
          </Routes>
        </div>
        <button
          className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-white/30 dark:bg-gray-900/60 backdrop-blur-xl px-8 py-4 rounded-full shadow-2xl border border-white/20 dark:border-gray-700 text-lg font-bold flex items-center gap-3 transition hover:scale-105 hover:bg-white/50 dark:hover:bg-gray-800/80"
          onClick={() => setDark(d => !d)}
        >
          <span className={dark ? "animate-spin-slow" : ""}>{dark ? '☀️' : '🌙'}</span>
          <span className={dark ? "text-yellow-300" : "text-indigo-700"}>{dark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </Router>
    </div>
  );
}

export default App;
