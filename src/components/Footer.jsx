// src/components/Footer.jsx
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-[#0EA5E9]"><span className="text-white">Ne</span>3M</h2>
          <p className="mt-4 text-sm text-gray-400">
            <span className="text-white">Ne<span className="text-[#0EA5E9]">3M</span></span> is an innovative collaborative marketing platform that connects 
            merchants and independent marketers to boost visibility and sales.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#" className="hover:text-[#0EA5E9] transition">How it Works</a></li>
            <li><a href="#" className="hover:text-[#0EA5E9] transition">Merchants</a></li>
            <li><a href="#" className="hover:text-[#0EA5E9] transition">Marketers</a></li>
            <li><a href="#" className="hover:text-[#0EA5E9] transition">Contact</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white">Follow Us</h3>
          <div className="mt-4 flex space-x-4">
            <a href="#" className="hover:text-[#0EA5E9]"><Facebook size={22} /></a>
            <a href="#" className="hover:text-[#0EA5E9]"><Twitter size={22} /></a>
            <a href="#" className="hover:text-[#0EA5E9]"><Linkedin size={22} /></a>
            <a href="#" className="hover:text-[#0EA5E9]"><Instagram size={22} /></a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Ne3M. All rights reserved.
      </div>
    </footer>
  );
}
