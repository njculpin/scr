'use client'
import { useState } from 'react'
import Link from 'next/link'

const pages = [
  { label: 'Car Builder', route: '/car-builder' },
  { label: 'Map Builder', route: '/map-builder' },
  { label: 'Drive',       route: '/drive' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="bg-white border-b">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-between h-16 items-center">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl text-black">
            SUNSET CITY RACERS
          </Link>
          {/* Desktop links */}
          <div className="hidden sm:flex sm:space-x-8">
            {pages.map((page) => (
              <Link
                key={page.route}
                href={page.route}
                className="text-black hover:text-gray-600 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-gray-400 text-sm font-medium"
              >
                {page.label}
              </Link>
            ))}
          </div>
          {/* Mobile hamburger */}
          <button
            className="sm:hidden p-2 rounded-md text-gray-400 hover:text-black"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {/* Mobile menu panel */}
      {open && (
        <div className="sm:hidden pt-2 pb-4 space-y-1">
          {pages.map((page) => (
            <Link
              key={page.route}
              href={page.route}
              className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-black hover:border-gray-400"
              onClick={() => setOpen(false)}
            >
              {page.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
