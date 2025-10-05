// src/pages/HowItWorks.jsx
import { Lightbulb, Users, TrendingUp } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <Lightbulb size={40} className="text-[#0EA5E9]" />,
      title: "1. Merchants Post Products",
      desc: "Merchants list their products and services on Ne3M to gain visibility and reach a wider audience.",
    },
    {
      icon: <Users size={40} className="text-[#0EA5E9]" />,
      title: "2. Marketers Promote",
      desc: "Independent marketers choose products they like and promote them across digital channels.",
    },
    {
      icon: <TrendingUp size={40} className="text-[#0EA5E9]" />,
      title: "3. Win-Win Growth",
      desc: "Merchants increase sales, marketers earn rewards everyone grows together.",
    },
  ];

  return (
    <section className="bg-white text-gray-800 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Page Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-[#0F172A]">
          How <span className="text-black">Ne<span className="text-[#0EA5E9]">3M</span></span> Works
        </h1>
        <p className="mt-4 text-center text-gray-500 max-w-2xl mx-auto">
          A simple, collaborative system designed to benefit both merchants and independent marketers.
        </p>

        {/* Steps */}
        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 shadow-lg rounded-2xl p-8 text-center hover:shadow-2xl transition"
            >
              <div className="flex justify-center mb-6">{step.icon}</div>
              <h3 className="text-xl font-semibold text-[#0F172A]">{step.title}</h3>
              <p className="mt-4 text-gray-600">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <a
            href="#"
            className="px-8 py-3 bg-[#0EA5E9] text-white font-semibold rounded-lg shadow-lg hover:bg-[#0284C7] transition"
          >
            Join Ne3M Today
          </a>
        </div>
      </div>
    </section>
  );
}
