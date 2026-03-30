"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { X, Check, Leaf, Truck, Droplets, Scissors, Snowflake, Package } from "lucide-react"

const regularFreezing = [
  "Продукты смерзаются в монолитный блок",
  "При разморозке теряется до 50% сока и питательных веществ",
  "Деформируется форма и структура",
  "Невозможно взять нужное количество",
  "Повторная заморозка уничтожает продукт",
]

const iqfBenefits = [
  "Каждый кусочек заморожен отдельно, не слипается",
  "Сохраняется до 95% витаминов и минералов",
  "Структура, цвет и вкус — как свежий продукт",
  "Отсыпьте ровно столько, сколько нужно",
  "Срок хранения 12–18 месяцев без консервантов",
]

const processSteps = [
  {
    icon: Leaf,
    title: "Собственные поля",
    description: "Выращиваем сами с первого семени. Капельное орошение, агроконтроль.",
  },
  {
    icon: Truck,
    title: "Сбор урожая",
    description: "Механизированная уборка в пик зрелости. Максимальное содержание витаминов.",
  },
  {
    icon: Droplets,
    title: "Мойка и сортировка",
    description: "Многоступенчатая очистка, инспекция и калибровка на конвейере.",
  },
  {
    icon: Scissors,
    title: "Нарезка",
    description: "Соцветия, кубик 10×10/20×20 мм, слайс — по стандарту заказчика.",
  },
  {
    icon: Snowflake,
    title: "Шоковая заморозка −35°C",
    description: "IQF-туннель. Каждый кусочек отдельно за 8–12 минут.",
    highlight: true,
  },
  {
    icon: Package,
    title: "Упаковка и хранение",
    description: "Мешки 10/20 кг. Склад −18°C. Срок хранения 18 месяцев.",
  },
]

const stats = [
  { value: "−35°C", label: "Температура заморозки" },
  { value: "8–12 мин", label: "Время заморозки одной партии" },
  { value: "95%", label: "Сохранение питательных веществ" },
  { value: "0", label: "Консервантов и добавок" },
]

function AnimatedNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const duration = 2000
      const steps = 60
      const increment = value / steps
      let current = 0
      const timer = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(timer)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)
      return () => clearInterval(timer)
    }
  }, [isInView, value])

  return <span ref={ref}>{count}{suffix}</span>
}

export function IQFTechnology() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="technology" className="py-20 lg:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#8DC63F] uppercase text-sm font-semibold tracking-[0.1em] mb-4">
            Технология IQF
          </span>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-[#1A5C2A] mb-6 text-balance">
            Индивидуальная быстрая заморозка —<br className="hidden sm:block" />
            что это и почему это важно
          </h2>
          <p className="max-w-2xl mx-auto text-[#5A7A5A] text-lg leading-relaxed">
            IQF (Individually Quick Frozen) — технология шоковой заморозки, при которой каждый
            кусочек продукта замораживается отдельно при температуре −35°C за считанные минуты.
            Это позволяет сохранить структуру, цвет, вкус и до 95% питательных веществ.
          </p>
        </motion.div>

        {/* Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-[#FFF5F5] border border-[#FFD0D0] rounded-2xl p-6 lg:p-8"
          >
            <h3 className="flex items-center gap-2 text-xl font-bold text-[#B91C1C] mb-6">
              <X className="w-6 h-6" />
              Обычная блочная заморозка
            </h3>
            <ul className="space-y-4">
              {regularFreezing.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-[#7F1D1D]">
                  <X className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#DC2626]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-[#F0FAF0] border border-[#B8E6B8] rounded-2xl p-6 lg:p-8"
          >
            <h3 className="flex items-center gap-2 text-xl font-bold text-[#1A5C2A] mb-6">
              <Check className="w-6 h-6 text-[#8DC63F]" />
              Технология IQF (Frosco)
            </h3>
            <ul className="space-y-4">
              {iqfBenefits.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-[#1A5C2A]">
                  <Check className="w-5 h-5 mt-0.5 flex-shrink-0 text-[#8DC63F]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Process Steps */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center text-2xl font-bold text-[#1A5C2A] mb-12"
          >
            Путь продукта: 6 этапов
          </motion.h3>

          <div className="relative">
            {/* Timeline line - desktop */}
            <div className="hidden lg:block absolute top-16 left-0 right-0 h-0.5 bg-[#E2EBE2]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-4">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="relative"
                >
                  {/* Step number */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-4 mx-auto lg:mx-0 relative z-10 ${
                      step.highlight
                        ? "bg-[#1A5C2A] text-white"
                        : "bg-[#8DC63F] text-[#1A5C2A]"
                    }`}
                  >
                    {index + 1}
                  </div>

                  <div
                    className={`text-center lg:text-left p-4 rounded-xl ${
                      step.highlight ? "bg-[#1A5C2A] text-white" : ""
                    }`}
                  >
                    <step.icon
                      className={`w-8 h-8 mx-auto lg:mx-0 mb-3 ${
                        step.highlight ? "text-[#8DC63F]" : "text-[#2E7D3A]"
                      }`}
                    />
                    <h4
                      className={`font-bold mb-2 ${
                        step.highlight ? "text-white" : "text-[#1A5C2A]"
                      }`}
                    >
                      {step.title}
                    </h4>
                    <p
                      className={`text-sm leading-relaxed ${
                        step.highlight ? "text-white/80" : "text-[#5A7A5A]"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>

                  {/* Highlight banner for step 5 */}
                  {step.highlight && (
                    <div className="mt-4 bg-[#1A5C2A]/10 rounded-lg p-3 text-center lg:text-left">
                      <p className="text-xs text-[#1A5C2A] flex items-center justify-center lg:justify-start gap-2">
                        <Snowflake className="w-4 h-4" />
                        Ключевой этап
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="bg-[#F4F9F4] rounded-2xl p-8 lg:p-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-extrabold text-[#1A5C2A] mb-2">
                  {stat.value === "95%" ? (
                    <><AnimatedNumber value={95} />%</>
                  ) : stat.value === "0" ? (
                    <AnimatedNumber value={0} />
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="text-[#5A7A5A] text-sm lg:text-base">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
