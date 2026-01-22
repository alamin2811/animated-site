"use client"

import Link from "next/link"
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">

        {/* Branding */}
        <div className="flex flex-col space-y-4">
          <h2 className="text-xl font-bold tracking-wide">
            Animated<span className="text-indigo-400">Site</span>
          </h2>
          <p className="text-white/70 text-sm">
            Crafting high-performance web experiences with Next.js, Tailwind, and GSAP.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col space-y-2">
          <h3 className="font-semibold text-white">Quick Links</h3>
          <Link href="#about" className="text-white/70 hover:text-indigo-400 transition">
            About
          </Link>
          <Link href="#products" className="text-white/70 hover:text-indigo-400 transition">
            Products
          </Link>
          <Link href="#contact" className="text-white/70 hover:text-indigo-400 transition">
            Contact
          </Link>
        </div>

        {/* Social Media */}
        <div className="flex flex-col space-y-2">
          <h3 className="font-semibold text-white">Follow Us</h3>
          <div className="flex space-x-4 mt-2">
            <Link href="https://facebook.com" target="_blank" className="hover:text-indigo-400 transition">
              <FaFacebookF />
            </Link>
            <Link href="https://twitter.com" target="_blank" className="hover:text-indigo-400 transition">
              <FaTwitter />
            </Link>
            <Link href="https://instagram.com" target="_blank" className="hover:text-indigo-400 transition">
              <FaInstagram />
            </Link>
            <Link href="https://linkedin.com" target="_blank" className="hover:text-indigo-400 transition">
              <FaLinkedinIn />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="border-t border-white/10 mt-8 pt-4 text-center text-white/50 text-sm pb-[20px]">
        &copy; {new Date().getFullYear()} AnimatedSite. All rights reserved.
      </div>
    </footer>
  )
}
