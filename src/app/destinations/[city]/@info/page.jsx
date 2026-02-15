'use client'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'

function Page() {
  const { city } = useParams()
  const router = useRouter()

  const cityImages = {
    Paris: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    Tokyo: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
    NewYork: "https://images.unsplash.com/photo-1496440737103-cd596325d314"
  }

  const image = cityImages[city]

  return (
    <div
      className="min-h-screen flex items-center justify-center text-white relative"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
        backgroundPosition: "center"
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-2xl px-6">

        <h1 className="text-5xl font-bold mb-6">
          {city}
        </h1>

        <p className="text-lg text-gray-200 mb-8">
          {city} is one of the most beautiful and exciting destinations in the world.
          Experience culture, food, adventure and unforgettable memories.
        </p>

        <button
          onClick={() => router.push("/destinations")}
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:scale-105 hover:bg-yellow-300 transition duration-300"
        >
          ← Back to Destinations
        </button>

      </div>

    </div>
  )
}

export default Page
