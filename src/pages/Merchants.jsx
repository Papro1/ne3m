// src/pages/Merchants.jsx
export default function Merchants() {
  const merchants = [
    {
      id: 1,
      name: "TechZone Electronics",
      category: "Electronics",
      image: "/electronic.jpg",
      rating: 4.8,
    },
    {
      id: 2,
      name: "FreshMart Grocery",
      category: "Supermarket",
      image: "/supermarket.jpeg",
      rating: 4.5,
    },
    {
      id: 3,
      name: "StyleHub Fashion",
      category: "Clothing",
      image: "clothing.jpeg",
      rating: 4.7,
    },
    {
      id: 4,
      name: "Foodie’s Delight",
      category: "Restaurant",
      image: "/restaurant.jpeg",
      rating: 4.6,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Our Trusted Merchants</h1>
        <p className="text-lg max-w-2xl mx-auto">
          Explore top merchants accepting our platform. Shop securely and
          conveniently from verified partners worldwide.
        </p>
      </section>

      {/* Merchants List */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {merchants.map((merchant) => (
          <div
            key={merchant.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={merchant.image}
              alt={merchant.name}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {merchant.name}
              </h2>
              <p className="text-blue-600 font-medium">{merchant.category}</p>
              <p className="text-yellow-500 mt-2">⭐ {merchant.rating}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <section className="text-center py-12 bg-blue-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Want to become a merchant?
        </h2>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition">
          Join as a Merchant
        </button>
      </section>
    </div>
  );
}
