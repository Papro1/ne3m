// src/components/Header.jsx
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {Link, Navigate} from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img src="/logo.png" alt="Ne3M Logo" className="w-10 h-10" />
          <span className="text-xl font-bold text-black">Ne<span className="text-[#0EA5E9]">3M</span></span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 font-medium ">
          <Link to="/" className="text-[#0EA5E9] hover:underline">Home</Link>
          <Link to="/how" className="text-[#0EA5E9] hover:underline">How it Works</Link>
          <Link to="/merchants" className="text-[#0EA5E9] hover:underline">Merchants</Link>
          <Link to="/marketers" className="text-[#0EA5E9] hover:underline">Marketers</Link>
          <Link to="/contact" className="text-[#0EA5E9] hover:underline">Contact</Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-black rounded-md hover:bg-[#0EA5E9] hover:text-white transition"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white flex flex-col px-6 py-4 space-y-4 text-lg font-medium">
          <Link to="/" className="text-[#0EA5E9] hover:underline">Home</Link>
          <Link to="/how" className="text-[#0EA5E9] hover:underline">How it Works</Link>
          <Link to="/merchants" className="text-[#0EA5E9] hover:underline">Merchants</Link>
          <Link to="/marketers" className="text-[#0EA5E9] hover:underline">Marketers</Link>
          <Link to="/contact" className="text-[#0EA5E9] hover:underline">Contact</Link>
        </div>
      )}
    </header>
  );
}
