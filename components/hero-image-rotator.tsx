"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const images = [
  "/images/hero-interface.jpeg",
  "/images/hero-circuitry.jpeg",
  "/images/hero-cyber-tree.jpeg",
]

export function HeroImageRotator() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const intervalId = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % images.length)
    }, 45_000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <div className="group relative isolate mx-auto flex min-h-[34rem] max-w-5xl items-center justify-center overflow-hidden rounded-xl border border-blue-500/25 bg-slate-900/10 shadow-sm transition-shadow duration-500 hover:shadow-xl sm:min-h-[28rem]">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {images.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-[1600ms] ease-in-out ${
              index === activeIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              priority={index === 0}
              sizes="(max-width: 640px) 100vw, 1024px"
              className="scale-105 object-cover blur-[3px] transition-transform duration-700 group-hover:scale-110"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-white/25 dark:bg-slate-950/35" />
      </div>
    </div>
  )
}
