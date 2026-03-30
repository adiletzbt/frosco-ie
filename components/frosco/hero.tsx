"use client"

import { motion } from "framer-motion"
import { Leaf, Snowflake, CheckCircle } from "lucide-react"

const stats = [
  { value: "−35°C", label: "Шоковая заморозка" },
  { value: "95%", label: "Сохранение витаминов" },
  { value: "18 мес", label: "Срок хранения" },
]

export function Hero() {
  return (
    <section className="min-h-[90vh] bg-gradient-to-br from-white via-white to-[#EFF7EF] pt-20 lg:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-[#8DC63F]/20 text-[#1A5C2A] px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Leaf className="w-4 h-4" />
              Казахстан · Алматинская область
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold text-[#1A5C2A] leading-[1.1] mb-6 text-balance"
            >
              Замороженные овощи и ягоды —{" "}
              <span className="text-[#2E7D3A]">свежесть, сохранённая навсегда</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#5A7A5A] text-lg lg:text-xl font-medium leading-relaxed mb-8 max-w-xl"
            >
              Производственный комплекс полного цикла: от собственных полей с капельным
              орошением до готовой IQF-продукции и холодного хранения.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a
                href="#products"
                className="inline-flex items-center justify-center bg-[#8DC63F] text-[#1A5C2A] px-6 py-3.5 rounded-full font-semibold text-base hover:bg-[#7AB835] transition-colors"
              >
                Наша продукция
              </a>
              <a
                href="#technology"
                className="inline-flex items-center justify-center border-2 border-[#1A5C2A] text-[#1A5C2A] px-6 py-3.5 rounded-full font-semibold text-base hover:bg-[#1A5C2A] hover:text-white transition-colors"
              >
                Узнать об IQF
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3"
            >
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl px-4 py-3 shadow-sm border border-[#E2EBE2]"
                >
                  <span className="font-bold text-[#1A5C2A]">{stat.value}</span>
                  <span className="text-[#5A7A5A] text-sm ml-2">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-[#EFF7EF] via-[#D4ECD4] to-[#8DC63F]/30">
              {/* PHOTO: aerial view of green vegetable fields */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-[#2E7D3A]/40">
                  <Leaf className="w-24 h-24 mx-auto mb-4" />
                  <Snowflake className="w-16 h-16 mx-auto" />
                </div>
              </div>

              {/* Floating card bottom-left */}
              <div className="absolute bottom-6 left-6 bg-white rounded-xl px-4 py-3 shadow-lg flex items-center gap-3">
                <span className="text-2xl">🥦</span>
                <div>
                  <p className="font-semibold text-[#1A5C2A] text-sm">Брокколи IQF</p>
                  <p className="text-[#5A7A5A] text-xs">Урожай 2024</p>
                </div>
              </div>

              {/* Floating badge top-right */}
              <div className="absolute top-6 right-6 bg-[#8DC63F] text-[#1A5C2A] rounded-full px-4 py-2 shadow-lg flex items-center gap-2 text-sm font-semibold">
                <CheckCircle className="w-4 h-4" />
                HACCP сертификат
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
