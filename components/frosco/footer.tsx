"use client"

import { FroscoLogo } from "./logo"
import { Phone, Mail } from "lucide-react"

const footerLinks = [
  { href: "#technology", label: "Технология IQF" },
  { href: "#about", label: "О компании" },
  { href: "#services", label: "Услуги" },
  { href: "#products", label: "Продукция" },
  { href: "#gallery", label: "Галерея" },
  { href: "#contact", label: "Контакты" },
]

export function Footer() {
  return (
    <footer className="bg-[#0F3D1A] border-t-[3px] border-[#8DC63F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Column 1 - Logo & Info */}
          <div>
            <FroscoLogo className="h-10 w-auto mb-4 [&_text]:fill-white [&_path]:stroke-[#8DC63F]" />
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Завод глубокой переработки плодоовощной продукции
            </p>
            <p className="text-white/50 text-sm">
              Алматинская обл., Енбекшиказахский р-н
            </p>
          </div>

          {/* Column 2 - Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Навигация</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-[#8DC63F] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Contacts */}
          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <div className="space-y-3 mb-6">
              <a
                href="tel:+77084820155"
                className="flex items-center gap-3 text-white/70 hover:text-[#8DC63F] transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +7 708 482 01 55
              </a>
              <a
                href="tel:+77779503690"
                className="flex items-center gap-3 text-white/70 hover:text-[#8DC63F] transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +7 777 950 36 90
              </a>
              <a
                href="mailto:info@frosco.kz"
                className="flex items-center gap-3 text-white/70 hover:text-[#8DC63F] transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                info@frosco.kz
              </a>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {["I", "W", "T"].map((letter, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white/10 hover:bg-[#8DC63F] rounded-full flex items-center justify-center text-white text-sm font-medium transition-colors"
                >
                  {letter}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">
              © 2025 FROSCO. Все права защищены.
            </p>
            <a
              href="https://frosco.kz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8DC63F] text-sm hover:text-white transition-colors"
            >
              frosco.kz
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
