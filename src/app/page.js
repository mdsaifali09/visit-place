import React from "react";
import Link from "next/link";

function Page() {
  return (
    <div className="w-full min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="w-full h-[90vh] bg-[url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')] bg-cover bg-center flex items-center justify-center">
        
        <div className="bg-black/60 backdrop-blur-md p-10 rounded-xl text-center text-white max-w-2xl shadow-2xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Discover Beautiful Places 🌍
          </h1>
          <p className="text-lg mb-6 text-gray-200">
            Your journey begins here. Explore stunning destinations and unforgettable travel experiences.
          </p>

          <Link href="/destinations">
            <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:scale-105 hover:bg-yellow-300 transition duration-300">
              Start Exploring
            </button>
          </Link>
        </div>

      </section>


      {/* Featured Destinations */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Top Travel Picks ✈️</h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {/* Santorini */}
          <div className="relative group rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad" 
              alt="Santorini"
              className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>
            <div className="absolute bottom-5 left-5 text-white text-left">
              <h3 className="text-2xl font-bold">Santorini</h3>
              <p className="text-sm">Stunning sunsets & blue domes</p>
            </div>
          </div>

          {/* Maldives (Updated Better Image) */}
          <div className="relative group rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8" 
              alt="Maldives"
              className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>
            <div className="absolute bottom-5 left-5 text-white text-left">
              <h3 className="text-2xl font-bold">Maldives</h3>
              <p className="text-sm">Luxury water villas & crystal waters</p>
            </div>
          </div>

          {/* Dubai (New Better Replacement) */}
          <div className="relative group rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1508057198894-247b23fe5ade" 
              alt="Dubai"
              className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>
            <div className="absolute bottom-5 left-5 text-white text-left">
              <h3 className="text-2xl font-bold">Dubai</h3>
              <p className="text-sm">Desert safari & modern skyline</p>
            </div>
          </div>

        </div>
      </section>


      {/* CTA Section */}
      <section className="bg-gradient-to-r from-yellow-400 to-orange-400 py-16 text-center text-black">
        <h2 className="text-4xl font-bold mb-6">
          Ready For Your Next Adventure?
        </h2>
        <Link href="/contact">
          <button className="bg-black text-white px-8 py-3 rounded-full hover:scale-105 hover:bg-gray-800 transition duration-300">
            Plan Your Trip
          </button>
        </Link>
      </section>

    </div>
  );
}

export default Page;
