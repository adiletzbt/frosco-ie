"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Leaf, Palette, Package } from "lucide-react"

const products = [
  {
    emoji: "🥦",
    name: "Брокколи IQF",
    badge: "Собственное выращивание",
    badgeIcon: Leaf,
    badgeColor: "bg-[#8DC63F]/20 text-[#1A5C2A]",
    specs: [
      { label: "Фракция", value: "Соцветия 20–40 мм" },
      { label: "Упаковка", value: "Мешки 10 / 20 кг" },
      { label: "Сезон", value: "Июль — Октябрь" },
      { label: "Происхождение", value: "Собственные поля" },
    ],
    imageComment: "PHOTO: frozen broccoli florets",
    gradient: "from-[#90EE90]/30 via-[#228B22]/20 to-[#006400]/10",
  },
  {
    emoji: "🫑",
    name: "Перец кубик IQF",
    badge: "3 цвета в ассортименте",
    badgeIcon: Palette,
    badgeColor: "bg-[#F5A623]/20 text-[#B8860B]",
    specs: [
      { label: "Фракция", value: "Кубик 10×10 / 20×20 мм" },
      { label: "Виды", value: "Моно и микс" },
      { label: "Сезон", value: "Август — Октябрь" },
      { label: "Цвета", value: "Красный · Жёлтый · Зелёный" },
    ],
    imageComment: "PHOTO: frozen pepper cubes",
    gradient: "from-[#FFD700]/30 via-[#FF6347]/20 to-[#228B22]/10",
  },
  {
    emoji: "🍓",
    name: "Малина IQF",
    badge: "Давальческое сырьё",
    badgeIcon: Package,
    badgeColor: "bg-[#6EC6EA]/20 text-[#1A5C2A]",
    specs: [
      { label: "Фракция", value: "Целая ягода" },
      { label: "Упаковка", value: "10 / 20 кг" },
      { label: "Сезон", value: "Июль — Август" },
      { label: "Источник", value: "Казахстан + давальч." },
    ],
    imageComment: "PHOTO: frozen raspberries",
    gradient: "from-[#DC143C]/30 via-[#FF69B4]/20 to-[#8B0000]/10",
  },
]

export function Products() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="products" className="py-20 lg:py-32 bg-[#F4F9F4]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#8DC63F] uppercase text-sm font-semibold tracking-[0.1em] mb-4">
            Продукция
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[#1A5C2A]">
            Что мы производим
          </h2>
        </motion.div>

        {/* Product Cards */}
        <div className="space-y-6">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-2xl border border-[#E2EBE2] overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="grid md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
                {/* Image */}
                <div
                  className={`aspect-square md:aspect-auto bg-gradient-to-br ${product.gradient} relative flex items-center justify-center`}
                >
                  {/* {product.imageComment} */}
                  <span className="text-8xl">{product.emoji}</span>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="text-2xl font-bold text-[#1A5C2A] mb-4">{product.name}</h3>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {product.specs.map((spec, specIndex) => (
                      <div key={specIndex}>
                        <p className="text-xs text-[#5A7A5A] uppercase tracking-wide mb-1">
                          {spec.label}
                        </p>
                        <p className="text-[#1A5C2A] font-medium">{spec.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Badge */}
                  <div
                    className={`inline-flex items-center gap-2 ${product.badgeColor} px-4 py-2 rounded-full text-sm font-medium mb-6`}
                  >
                    <product.badgeIcon className="w-4 h-4" />
                    {product.badge}
                  </div>

                  {/* CTA */}
                  <div>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center bg-[#8DC63F] text-[#1A5C2A] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#7AB835] transition-colors"
                    >
                      Запросить цену
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
