"use client"

import Link from "next/link"
import { useEffect, useRef } from "react"
import gsap from "gsap"

const Header = () => {
  const headerRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        delay: 0.2,
      }
    )
  }, [])

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-wide text-white"
        >
          Page<span className="text-indigo-400">Logo</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
          <Link href="#home" className="hover:text-white transition">
            Home
          </Link>
          <Link href="#about" className="hover:text-white transition">
            About
          </Link>
          <Link href="#products" className="hover:text-white transition">
            Products
          </Link>
          <Link href="#contact" className="hover:text-white transition">
            Contact
          </Link>
        </nav>

        {/* CTA */}
        <button className="hidden md:inline-flex px-4 py-2 rounded-full bg-white text-black text-sm font-medium hover:bg-indigo-400 hover:text-white transition">
          Connect Wallet
        </button>
      </div>
    </header>
  )
}

export default Header
