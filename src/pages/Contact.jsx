// src/pages/Contact.jsx
export default function Contact() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h2 className="text-4xl font-bold text-center text-[#0056A6] mb-4">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Have questions or need support? We’d love to hear from you.  
        </p>

        {/* Contact Form & Info */}
        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Form */}
          <form className="bg-white shadow-lg rounded-2xl p-8 space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#0056A6] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#0056A6] outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-[#0056A6] outline-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0056A6] text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>

          {/* Contact Information */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-[#0056A6] mb-2">
                Our Office
              </h3>
              <p className="text-gray-600">
                Avenue de l’Indépendance, Bujumbura, Burundi
              </p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-[#0056A6] mb-2">
                Email
              </h3>
              <p className="text-gray-600">support@yourproject.com</p>
            </div>

            <div className="bg-white shadow-lg rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-[#0056A6] mb-2">
                Phone
              </h3>
              <p className="text-gray-600">+257 79 00 00 00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
