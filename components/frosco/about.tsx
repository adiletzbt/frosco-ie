"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Leaf, Zap, Building2, Recycle, MapPin } from "lucide-react"
import Image from "next/image"

const features = [
  {
    icon: Leaf,
    title: "Собственное сельхозпроизводство",
    description: "Поля с системой капельного орошения. Контроль качества с первого семени.",
  },
  {
    icon: Zap,
    title: "Технология шоковой заморозки IQF",
    description: "Современное оборудование. Сохранение структуры и питательных веществ.",
  },
  {
    icon: Building2,
    title: "Промышленные хранилища",
    description: "Низкотемпературные склады с автоматизированным контролем.",
  },
  {
    icon: Recycle,
    title: "Толлинговые услуги",
    description: "Принимаем сырьё заказчика — возвращаем готовый замороженный продукт.",
  },
]

export function About() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-20 lg:py-32 bg-[#F4F9F4]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-[#EFF7EF] via-[#D4ECD4] to-[#8DC63F]/40 relative">
              <Image
                src="/images/greenhouse-workers.jpg"
                alt="FROSCO greenhouse operations"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute bottom-4 right-4 lg:bottom-6 lg:right-6 bg-white rounded-xl px-4 py-3 shadow-lg flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#8DC63F]" />
              <span className="text-sm font-medium text-[#1A5C2A]">
                Енбекшиказахский район, Алматинская область
              </span>
            </div>
          </motion.div>

          {/* Right - Content */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-block text-[#8DC63F] uppercase text-sm font-semibold tracking-[0.1em] mb-4"
            >
              О компании
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[#1A5C2A] mb-6 text-balance"
            >
              Производственный комплекс полного цикла
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#5A7A5A] text-lg leading-relaxed mb-10"
            >
              FROSCO — казахстанский производитель замороженных овощей и ягод. Мы контролируем
              каждый этап производства: от выращивания сырья на собственных полях с капельным
              поливом до готовой продукции, хранения и толлинговых услуг.
            </motion.p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-[#8DC63F]/20 rounded-xl flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-[#2E7D3A]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1A5C2A] mb-1">{feature.title}</h3>
                    <p className="text-[#5A7A5A] text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
