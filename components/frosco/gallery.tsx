"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Search, Leaf, Snowflake, Package, Warehouse, Truck, Camera } from "lucide-react"

const galleryItems = [
  {
    comment: "PHOTO: broccoli field aerial",
    icon: Leaf,
    aspectClass: "aspect-[4/5]",
    gradient: "from-[#90EE90]/40 via-[#228B22]/30 to-[#006400]/20",
  },
  {
    comment: "PHOTO: IQF tunnel interior",
    icon: Snowflake,
    aspectClass: "aspect-square",
    gradient: "from-[#87CEEB]/40 via-[#6EC6EA]/30 to-[#4169E1]/20",
  },
  {
    comment: "PHOTO: packed product bags",
    icon: Package,
    aspectClass: "aspect-[3/4]",
    gradient: "from-[#DEB887]/40 via-[#D2B48C]/30 to-[#8B7355]/20",
  },
  {
    comment: "PHOTO: cold storage warehouse",
    icon: Warehouse,
    aspectClass: "aspect-[4/3]",
    gradient: "from-[#B0C4DE]/40 via-[#778899]/30 to-[#4682B4]/20",
  },
  {
    comment: "PHOTO: harvesting process",
    icon: Truck,
    aspectClass: "aspect-square",
    gradient: "from-[#F0E68C]/40 via-[#DAA520]/30 to-[#B8860B]/20",
  },
  {
    comment: "PHOTO: finished product close-up",
    icon: Camera,
    aspectClass: "aspect-[3/4]",
    gradient: "from-[#98FB98]/40 via-[#8DC63F]/30 to-[#228B22]/20",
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
                className={`${item.aspectClass} bg-gradient-to-br ${item.gradient} rounded-2xl overflow-hidden relative group cursor-pointer shadow-sm hover:shadow-lg transition-all`}
              >
                {/* {item.comment} */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <item.icon className="w-16 h-16 text-[#1A5C2A]/20" />
                </div>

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
