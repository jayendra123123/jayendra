import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="bg-white/40 backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] py-4 px-8 flex justify-between items-center rounded-b-2xl border-b border-white/30">
      <div className="text-indigo-700 text-3xl font-extrabold tracking-widest drop-shadow-lg">Astrape Shop</div>
      <div className="space-x-6">
        <Link to="/items" className="text-indigo-700 hover:text-pink-500 font-semibold transition drop-shadow">Items</Link>
        <Link to="/cart" className="text-indigo-700 hover:text-pink-500 font-semibold transition drop-shadow">Cart</Link>
        <Link to="/login" className="text-indigo-700 hover:text-pink-500 font-semibold transition drop-shadow">Login</Link>
        <Link to="/signup" className="text-indigo-700 hover:text-pink-500 font-semibold transition drop-shadow">Signup</Link>
      </div>
    </nav>
  );
}
