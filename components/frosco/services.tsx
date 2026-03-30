"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Snowflake, ArrowRight, Package, Warehouse } from "lucide-react"

const services = [
  {
    icon: Snowflake,
    badge: "Основная услуга",
    badgeColor: "bg-[#8DC63F] text-[#1A5C2A]",
    title: "IQF — Шоковая заморозка",
    description:
      "Производство замороженных овощей и ягод с применением технологии IQF. Продукция сохраняет питательные вещества, форму и цвет.",
    tags: ["Овощи", "Ягоды и фрукты", "Оптовые поставки", "Фасовка под заказ"],
    imageComment: "PHOTO: IQF freezing tunnel or frozen broccoli",
  },
  {
    icon: Package,
    badge: "Давальческое сырьё",
    badgeColor: "bg-[#6EC6EA] text-[#1A5C2A]",
    title: "Толлинг на давальческом сырье",
    description:
      "Переработка и заморозка вашего сырья на мощностях FROSCO. Вы привозите урожай — мы выполняем полный цикл.",
    tags: ["Приём и сортировка", "Мойка", "Заморозка IQF", "Упаковка и хранение"],
    imageComment: "PHOTO: raw vegetables being processed",
  },
  {
    icon: Warehouse,
    badge: "Аренда площадей",
    badgeColor: "bg-[#F5A623] text-[#1A5C2A]",
    title: "Аренда стеллажных хранилищ",
    description:
      "Низкотемпературные склады с автоматическим мониторингом. Гибкие сроки аренды. Разные температурные режимы.",
    tags: ["Гибкие сроки", "Автомониторинг", "Разные режимы", "Удобная логистика"],
    imageComment: "PHOTO: cold storage warehouse interior",
  },
]

export function Services() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-20 lg:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#8DC63F] uppercase text-sm font-semibold tracking-[0.1em] mb-4">
            Услуги FROSCO
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[#1A5C2A]">
            Три направления работы
          </h2>
        </motion.div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-white border border-[#E2EBE2] rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group"
            >
              {/* Image Placeholder */}
              <div className="aspect-video bg-gradient-to-br from-[#EFF7EF] via-[#D4ECD4] to-[#8DC63F]/30 relative">
                {/* {service.imageComment} */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <service.icon className="w-16 h-16 text-[#2E7D3A]/30" />
                </div>
                <div className={`absolute top-4 left-4 ${service.badgeColor} px-3 py-1 rounded-full text-xs font-semibold`}>
                  {service.badge}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#1A5C2A] mb-3">{service.title}</h3>
                <p className="text-[#5A7A5A] text-sm leading-relaxed mb-4">{service.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="bg-[#F4F9F4] text-[#2E7D3A] px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#1A5C2A] font-semibold text-sm hover:text-[#8DC63F] transition-colors group-hover:underline"
                >
                  Подробнее
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
