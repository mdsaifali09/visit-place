'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

function Page() {
  const router = useRouter()

  const destinations = [
    {
      name: "Paris",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
    },
    {
      name: "Tokyo",
      image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c"
    },
    {
      name: "NewYork",
      image: "https://images.unsplash.com/photo-1496440737103-cd596325d314"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white px-6 py-20">

      {/* Heading Section (thoda niche kiya) */}
      <div className="text-center mt-16">
        <h1 className="text-4xl md:text-5xl font-bold">
          Choose Your Destination 🌍
        </h1>

        <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
          Discover the beauty of the world's most iconic cities.
          Adventure, culture, food and unforgettable memories await you.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto mt-16">

        {destinations.map((d, index) => (
          <div
            key={index}
            onClick={() => router.push(`/destinations/${d.name}`)}
            className="relative group cursor-pointer rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src={d.image}
              alt={d.name}
              className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

            <div className="absolute bottom-6 left-6">
              <h2 className="text-3xl font-bold">{d.name}</h2>
              <p className="text-sm opacity-90">Click to explore</p>
            </div>
          </div>
        ))}

      </div>

      {/* New Section Below Cards */}
      <div className="mt-24 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-yellow-400">
          Why Travel With Us?
        </h2>

        <p className="text-gray-300 leading-relaxed">
          We provide carefully selected destinations, detailed travel guides, 
          and expert recommendations to make your journey smooth and unforgettable. 
          Whether you love beaches, mountains, or city life — we have something special for you.
        </p>

        <div className="flex justify-center gap-10 mt-10">
          <div>
            <h3 className="text-xl font-bold text-white">✈️ Easy Booking</h3>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">🌎 Worldwide Tours</h3>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">⭐ 5 Star Experience</h3>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Page
