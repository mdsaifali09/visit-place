'use client'
import { useParams } from 'next/navigation'
import React from 'react'
import parisimg from '@/assets/paris.jpg'
import newyorkimg from '@/assets/newyork.jpg'
import tokyoimg from '@/assets/tokyo.jpg'
import Image from 'next/image'
import Link from 'next/link'

function Page() {
  const { city } = useParams()

  const cityData = {
    Paris: {
      image: parisimg,
      description: "Paris is known as the City of Love. Famous for the Eiffel Tower, art, fashion, and romantic vibes."
    },
    Tokyo: {
      image: tokyoimg,
      description: "Tokyo is a vibrant mix of tradition and technology. From ancient temples to neon skyscrapers."
    },
    NewYork: {
      image: newyorkimg,
      description: "New York is the city that never sleeps. Home to Times Square, Central Park and iconic skyline."
    }
  }

  const selectedCity = cityData[city]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white flex items-center justify-center px-6 py-20">

      {selectedCity ? (
        <div className="max-w-4xl bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden p-8 flex flex-col md:flex-row gap-8 items-center">

          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <Image
              src={selectedCity.image}
              width={500}
              height={400}
              alt={city}
              className="rounded-2xl hover:scale-105 transition duration-500"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 text-center md:text-left">
            <h1 className="text-4xl font-bold">{city}</h1>
            <p className="text-gray-300">{selectedCity.description}</p>

            <Link href="/destinations">
              <button className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 hover:bg-yellow-300 transition duration-300">
                ← Back to Destinations
              </button>
            </Link>
          </div>

        </div>
      ) : (
        <h1 className="text-3xl font-bold">City Not Found 😢</h1>
      )}

    </div>
  )
}

export default Page
