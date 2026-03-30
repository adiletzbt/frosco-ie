"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Phone, Mail, MapPin, ExternalLink, Send } from "lucide-react"

const contactInfo = [
  { icon: Phone, text: "+7 708 482 01 55", href: "tel:+77084820155" },
  { icon: Phone, text: "+7 777 950 36 90", href: "tel:+77779503690" },
  { icon: Mail, text: "info@frosco.kz", href: "mailto:info@frosco.kz" },
]

const requestTypes = [
  { value: "wholesale", label: "Оптовая закупка" },
  { value: "tolling", label: "Толлинг" },
  { value: "storage", label: "Аренда хранилища" },
  { value: "other", label: "Другое" },
]

export function Contact() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 lg:py-32 bg-[#1A5C2A]" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold text-white mb-4">
              Свяжитесь с нами
            </h2>
            <p className="text-white/70 text-lg mb-10">
              Готовы ответить на вопросы о продукции, поставках и сотрудничестве
            </p>

            {/* Contact Items */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-4 text-white hover:text-[#8DC63F] transition-colors"
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.text}</span>
                </a>
              ))}
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 text-white mb-4">
              <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
              <div>
                <p>Республика Казахстан,</p>
                <p>Алматинская обл.,</p>
                <p>Енбекшиказахский р-н</p>
              </div>
            </div>

            {/* 2GIS Link */}
            <a
              href="https://2gis.kz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#8DC63F] hover:text-white transition-colors font-medium mb-10"
            >
              Открыть на 2GIS
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {["Instagram", "WhatsApp", "Telegram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-12 h-12 bg-white/10 hover:bg-[#8DC63F] rounded-full flex items-center justify-center text-white transition-colors"
                  aria-label={social}
                >
                  <span className="text-sm font-medium">{social[0]}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-2xl">
              <h3 className="text-xl font-bold text-[#1A5C2A] mb-6">Отправить запрос</h3>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#8DC63F]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-[#8DC63F]" />
                  </div>
                  <h4 className="text-xl font-bold text-[#1A5C2A] mb-2">Запрос отправлен!</h4>
                  <p className="text-[#5A7A5A]">Мы свяжемся с вами в ближайшее время</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#1A5C2A] mb-2">
                      Имя <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#E2EBE2] focus:border-[#8DC63F] focus:ring-2 focus:ring-[#8DC63F]/20 outline-none transition-colors text-[#1A5C2A]"
                      placeholder="Ваше имя"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-[#1A5C2A] mb-2">
                      Телефон <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-[#E2EBE2] focus:border-[#8DC63F] focus:ring-2 focus:ring-[#8DC63F]/20 outline-none transition-colors text-[#1A5C2A]"
                      placeholder="+7 ___"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium text-[#1A5C2A] mb-2"
                    >
                      Компания
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 rounded-xl border border-[#E2EBE2] focus:border-[#8DC63F] focus:ring-2 focus:ring-[#8DC63F]/20 outline-none transition-colors text-[#1A5C2A]"
                      placeholder="Название компании"
                    />
                  </div>

                  <div>
                    <label htmlFor="type" className="block text-sm font-medium text-[#1A5C2A] mb-2">
                      Тип запроса
                    </label>
                    <select
                      id="type"
                      name="type"
                      className="w-full px-4 py-3 rounded-xl border border-[#E2EBE2] focus:border-[#8DC63F] focus:ring-2 focus:ring-[#8DC63F]/20 outline-none transition-colors text-[#1A5C2A] bg-white"
                    >
                      {requestTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#1A5C2A] mb-2"
                    >
                      Сообщение
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-[#E2EBE2] focus:border-[#8DC63F] focus:ring-2 focus:ring-[#8DC63F]/20 outline-none transition-colors resize-none text-[#1A5C2A]"
                      placeholder="Ваше сообщение..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#8DC63F] text-[#1A5C2A] py-4 rounded-xl font-semibold text-base hover:bg-[#7AB835] transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      "Отправка..."
                    ) : (
                      <>
                        Отправить запрос
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[#5A7A5A] text-sm">
                    Ответим в течение 1 рабочего дня
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
