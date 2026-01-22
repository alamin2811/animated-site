"use client"

import { useRef, useEffect } from "react"
import gsap from "gsap"

export default function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
        },
      }
    )
  }, [])

  return <div ref={ref}>{children}</div>
}
