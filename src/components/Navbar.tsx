'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/school', label: 'School' },
  { href: '/church', label: 'Church' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/#contact', label: 'Visit Us' },
]

function linkStyle(href: string, pathname: string) {
  const active = pathname === href
  if (href === '/school') {
    return active
      ? 'bg-[#0096C7] text-white'
      : 'text-[#14213D] hover:bg-[#0096C7]/10 hover:text-[#007DA4]'
  }
  if (href === '/church') {
    return active
      ? 'bg-[#FFB703] text-[#14213D]'
      : 'text-[#14213D] hover:bg-[#FFB703]/20'
  }
  return active
    ? 'bg-[#14213D] text-white'
    : 'text-[#14213D] hover:bg-[#14213D]/5'
}

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (pathname.startsWith('/admin')) return null

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md shadow-[#14213D]/10' : 'bg-white/90 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#FFB703]/50 group-hover:ring-[#FFB703] transition-all">
            <Image
              src="/pictures/strong-tower-logo.jpeg"
              alt="Strong Tower of Zion"
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
          <div className="leading-tight">
            <p className="text-[#14213D] font-bold text-sm leading-none">Strong Tower of Zion</p>
            <p className="text-[#0096C7] text-xs">Healing Center</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${linkStyle(href, pathname)}`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#14213D] p-2 rounded-lg hover:bg-[#14213D]/5 transition"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-[#14213D]/10 px-4 py-4 flex flex-col gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${linkStyle(href, pathname)}`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
