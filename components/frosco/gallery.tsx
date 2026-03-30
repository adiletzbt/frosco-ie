"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Search } from "lucide-react"
import Image from "next/image"

const galleryItems = [
  {
    image: "/images/fresh-broccoli.jpg",
    alt: "Fresh broccoli from FROSCO fields",
    aspectClass: "aspect-[4/5]",
  },
  {
    image: "/images/greenhouse-seedlings.jpg",
    alt: "Seedlings in FROSCO greenhouse",
    aspectClass: "aspect-[16/9]",
  },
  {
    image: "/images/pepper-field.jpg",
    alt: "Red pepper in field",
    aspectClass: "aspect-[3/4]",
  },
  {
    image: "/images/tractor-sprayer.jpg",
    alt: "Agricultural equipment at FROSCO",
    aspectClass: "aspect-[16/9]",
  },
  {
    image: "/images/pepper-strips.jpg",
    alt: "IQF frozen pepper strips",
    aspectClass: "aspect-[3/4]",
  },
  {
    image: "/images/raspberry-granules.webp",
    alt: "IQF raspberry granules",
    aspectClass: "aspect-square",
  },
]

export function Gallery() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="gallery" className="py-20 lg:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#8DC63F] uppercase text-sm font-semibold tracking-[0.1em] mb-4">
            Галерея
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[#1A5C2A]">
            Производство вживую
          </h2>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 lg:gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="mb-4 lg:mb-6 break-inside-avoid"
            >
              <div
                className={`${item.aspectClass} rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-lg transition-all`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#1A5C2A]/0 group-hover:bg-[#1A5C2A]/40 transition-colors flex items-center justify-center">
                  <Search className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity transform scale-75 group-hover:scale-100" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
