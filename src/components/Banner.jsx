// src/components/Banner.jsx
import { useState, useEffect } from "react";

export default function Banner() {
  const images = [
    "/banner1.jpg",
    "/banner2.jpg",
    "/banner3.jpg",
  ];

  const [current, setCurrent] = useState(0);

  // Change image every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat transition-all duration-1000"
      style={{
        backgroundImage: `url(${images[current]})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 "></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Together We <span className="text-[#0EA5E9]">Grow</span>
        </h2>
        <p className="mt-6 max-w-2xl text-black text-lg">
          <span className="text-white">Ne<span className="text-[#0EA5E9]">3M</span></span> empowers merchants and marketers to collaborate, innovate, and 
          succeed building a future of shared growth and opportunity.
        </p>
        <a
          href="#"
          className="mt-8 px-8 py-3 bg-[#0EA5E9] text-white font-semibold rounded-lg shadow-lg hover:bg-[#0284C7] transition"
        >
          Join Ne3M Today
        </a>
      </div>
    </section>
  );
}
