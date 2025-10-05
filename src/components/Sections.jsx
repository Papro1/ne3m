// src/components/Sections.jsx
import { Users, ShoppingBag, TrendingUp } from "lucide-react";

export default function Sections() {
  const features = [
    {
      // icon: <Users size={40} className="text-[#0EA5E9]" />,
      img: "/section1.jpg",
      title: "Collaborative Network",
      desc: "Connect merchants with independent marketers to build strong, lasting partnerships."
    },
    {
      // icon: <ShoppingBag size={40} className="text-[#0EA5E9]" />,
      img: "/section2.jpg",
      title: "Smart Product Promotion",
      desc: "Boost visibility and sales without spending heavily on traditional advertising."
    },
    {
      // icon: <TrendingUp size={40} className="text-[#0EA5E9]" />,
      img: "/section4.jpg",
      title: "Win-Win Growth",
      desc: "Merchants grow their business while marketers earn rewards for their impact."
    },
  ];

  return (
    <section className="bg-white text-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-[#0F172A]">
          Why Choose <span className="text-black">Ne<span className="text-[#0EA5E9]">3M</span></span>
        </h2>
        <p className="mt-4 text-center text-gray-700 max-w-2xl mx-auto">
          Ne3M is built to empower both merchants and marketers with a platform 
          that drives real results.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {features.map((item, index) => (
            <div 
              key={index} 
              className="bg-white shadow-lg rounded-lg text-center hover:shadow-2xl transition"
            >
            <div className="overflow-hidden">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-50 object-cover hover:scale-105 transition-transform duration-500" />
             </div>
              <div className="p-10">
                <h3 className="text-xl font-semibold text-[#0EA5E9] mb-3">
                {item.title}
                 </h3>
                <p className="text-gray-700 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
