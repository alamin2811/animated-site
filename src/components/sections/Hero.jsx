"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function Hero() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const shapesRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // TEXT ANIMATION (GSAP homepage style)
      const tl = gsap.timeline({ delay: 0.4 })

      tl.from(titleRef.current.children, {
        y: 120,
        opacity: 0,
        stagger: 0.12,
        duration: 1.2,
        ease: "power4.out",
      }).from(
        subtitleRef.current,
        {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.6"
      )

      // BACKGROUND SHAPES ANIMATION
      gsap.to(shapesRef.current, {
        y: -120,
        rotation: 360,
        duration: 20,
        ease: "none",
        repeat: -1,
        stagger: {
          each: 2,
          from: "random",
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center text-white overflow-hidden"
    >
      {/* BACKGROUND SHAPES */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            ref={(el) => (shapesRef.current[i] = el)}
            className="absolute w-32 h-32 rounded-xl opacity-[0.7] blur-[5px] "
            style={{
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 80}%`,
              background:
                i % 2 === 0
                  ? "linear-gradient(135deg, #6366f1, #22d3ee)"
                  : "linear-gradient(135deg, #ec4899, #f97316)",
            }}
          />
        ))}
      </div>

      {/* CONTENT */}
      <div className="text-center px-6">
        <h1
          ref={titleRef}
          className="text-6xl md:text-7xl lg:text-8xl font-bold leading-tight"
        >
          <span className="block overflow-hidden">
            <span className="block">Test</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block">GSAP</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block text-indigo-400">Animation</span>
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="mt-6 text-lg text-white/70 max-w-xl mx-auto"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor, nesciunt.
        </p>
      </div>
    </section>
  )
}
