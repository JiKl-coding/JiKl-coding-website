'use client'

import { resetConsent } from "@/components/analytics/Analytics"
import { translations } from "@/lib/i18n"
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa"
import Link from "next/link"

const Footer = ({ locale }: { locale: "cs" | "en" }) => {
  const t = translations[locale]
  const year = new Date().getFullYear()

  return (
    <footer className="py-6 border-t border-[var(--line)] text-sm">
      {/* Ikony */}
      <div className="flex flex-col items-center justify-center gap-4 mb-4">
        <div className="flex gap-4 text-3xl text-[var(--foreground)]">
          <a
            href="https://github.com/JiKl-coding?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/jiří-klatovský-8605417b/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/jikl_aurelist/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaInstagram />
          </a>
          <a
            href="mailto:jirka@jikl-coding.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="hover:text-primary transition-colors duration-200"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Hlavní obsah */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 text-center md:text-left">
        {/* Levý blok */}
        <div className="flex flex-col gap-1">
          <p>&copy; {year} JiKl-coding – {t.footer.rights}</p>

          <Link
            href={`/${locale}/terms-of-service`}
            className="hover:underline font-bold"

            rel="noopener noreferrer"
          >
            {t.footer.terms}
          </Link>

          <Link
            href={`/${locale}/privacy-policy`}
            className="hover:underline font-bold"

            rel="noopener noreferrer"
          >
            {t.footer.privacy}
          </Link>

          <button
            type="button"
            onClick={resetConsent}
            className="hover:underline font-bold cursor-pointer md:text-left"
          >
            {t.footer.cookies}
          </button>
        </div>


        {/* Pravý blok */}
        <div className="flex flex-col gap-1 text-center md:text-right">
          <p><strong>Jiří Klatovský</strong></p>
          <p><strong>IČO:</strong> 23307421</p>
          <p>{t.footer.country}</p>
          <p>
            {t.footer.tradeRegister}
          </p>
          <p>{t.footer.vat}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
