'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

function Nav() {
  const pathname = usePathname()

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Contact", path: "/contact" }
  ]

  return (
    <div className='w-full h-[80px] backdrop-blur-md bg-white/70 shadow-md flex justify-between items-center px-8 fixed top-0 z-50'>

      {/* Logo */}
      <div className='text-2xl font-bold text-gray-800 cursor-pointer'>
        🌍 Travel Guide
      </div>

      {/* Links */}
      <ul className='flex items-center gap-8 text-lg font-medium'>

        {navLinks.map((link, index) => (
          <li key={index}>
            <Link 
              href={link.path}
              className={`relative pb-1 transition duration-300 
              ${pathname === link.path ? "text-blue-600" : "text-gray-700 hover:text-blue-600"}`}
            >
              {link.name}

              {/* Active Underline */}
              {pathname === link.path && (
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-blue-600 rounded-full"></span>
              )}
            </Link>
          </li>
        ))}

      </ul>

    </div>
  )
}

export default Nav
