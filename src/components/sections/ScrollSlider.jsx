"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import useSmoothScroll from "../../lib/useSmoothScroll"

gsap.registerPlugin(ScrollTrigger)

const slidesData = [
  {
    title: "Explore the Mountains",
    text: "Experience breathtaking views and adventure.",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "City Life",
    text: "Discover hidden gems in the bustling city.",
    img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Beach Vibes",
    text: "Relax and unwind by the sunny shores.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Forest Adventure",
    text: "Walk through serene forests.",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
]

export default function ScrollSlider() {
  const containerRef = useRef(null)
  const trackRef = useRef(null)
  const shapesRef = useRef([])

  // Apply smooth scroll
  useSmoothScroll()

  useEffect(() => {
    const container = containerRef.current
    const track = trackRef.current
    const slidesCount = slidesData.length

    // Set track width
    track.style.width = `${slidesCount * 100}vw`
    const horizontalDistance = track.scrollWidth - window.innerWidth

    // Set section height = horizontal distance + viewport height
    container.style.height = `${horizontalDistance + window.innerHeight}px`

    // Horizontal scroll animation
    gsap.to(track, {
      x: -horizontalDistance,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top 70px",
        end: horizontalDistance,
        scrub: true,
        pin: true,
        invalidateOnRefresh: true,
      },
    })

    // Animate background shapes
    gsap.to(shapesRef.current, {
      y: -80,
      rotation: 360,
      duration: 30,
      ease: "none",
      repeat: -1,
      stagger: { each: 3, from: "random" },
    })
  }, [])

  return (
    <section ref={containerRef} className="relative w-full overflow-hidden bg-black !translate-x-0">
      {/* Background gradient shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            ref={(el) => (shapesRef.current[i] = el)}
            className="absolute w-40 h-40 rounded-xl opacity-30 blur-3xl"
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

      {/* Slides track */}
      <div ref={trackRef} className="flex relative" style={{ willChange: "transform" }}>
        {slidesData.map((slide, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-screen flex flex-col md:flex-row items-center justify-center p-6"
          >
            {/* Image */}
            <div className="w-full md:w-1/2 h-80 md:h-full overflow-hidden">
              <img
                src={slide.img}
                alt={slide.title}
                className="max-w-[700px] object-cover object-center rounded-xl"
              />
            </div>
            {/* Text */}
            <div className="w-full md:w-1/2 md:pl-12 mt-6 md:mt-0 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">{slide.title}</h2>
              <p className="text-white/70 text-lg">{slide.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
