// src/pages/Marketers.jsx
export default function Marketers() {
  return (
    <div className="bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#0056A6] to-[#003f73] text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-4">For Marketers</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Empower your campaigns with smart tools, real-time analytics, and marketing strategies that deliver results.
        </p>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div>
          <img
            src="/marketer.jpg"
            alt="Marketing Strategies"
            className="rounded-2xl shadow-lg"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold text-[#0056A6] mb-4">Boost Your Reach</h2>
          <p className="text-lg mb-6">
            Use our platform to design, manage, and optimize your marketing campaigns.  
            Track results instantly and grow your audience like never before.
          </p>
          <ul className="space-y-3">
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#0056A6] rounded-full mr-3"></span>
              Smart advertising tools tailored for your audience
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#0056A6] rounded-full mr-3"></span>
              Real-time performance tracking
            </li>
            <li className="flex items-center">
              <span className="w-3 h-3 bg-[#0056A6] rounded-full mr-3"></span>
              Integrated social media marketing
            </li>
          </ul>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0056A6] text-white py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Ready to Grow Your Brand?</h2>
        <p className="mb-6">Join our marketers’ network and start building impactful campaigns today.</p>
        <button className="bg-white text-[#0056A6] px-6 py-3 rounded-xl font-semibold shadow-md hover:bg-gray-100 transition">
          Get Started
        </button>
      </section>
    </div>
  );
}
