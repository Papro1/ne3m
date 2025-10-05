// src/components/Hero.jsx
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-white text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-black">
            Boost Your <span className="text-[#0EA5E9]">Sales</span> with Collaborative Marketing
          </h1>
          <p className="mt-6 text-lg text-black -300">
            <span className="text-black">Ne<span className="text-[#0EA5E9]">3M</span></span> connects merchants and independent marketers to create a 
            win-win ecosystem. Merchants gain visibility, marketers earn 
            rewards. Together, we make business grow.
          </p>

          <div className="mt-8 flex space-x-4">
            <a
              href="#"
              className="px-6 py-3 bg-[#0EA5E9] text-white font-semibold rounded-lg shadow-md hover:bg-[#0284C7] transition flex items-center gap-2"
            >
              Get Started <ArrowRight size={20} />
            </a>
            <a
              href="#"
              className="px-6 py-3 border border-[#0EA5E9] text-[#0EA5E9] font-semibold rounded-lg hover:bg-[#0EA5E9] hover:text-white transition"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Hero Image / Illustration */}
        <div className="flex justify-center">
          <img
            src="/hero.jpg"
            alt="Marketing Illustration"
            className="w-80 md:w-full drop-shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
