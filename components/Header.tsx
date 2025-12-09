'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

import { siteConfig } from '@/config/site'

// Configuração do tamanho do logo (edite aqui para alterar)
const LOGO_SIZE_CLASSES = "w-[200px] h-[70px] sm:w-[280px] sm:h-[90px] md:w-[550px] md:h-[160px] lg:w-[450px] lg:h-[140px]"

const navLinks = siteConfig.nav

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full h-24 bg-dark-950/95 backdrop-blur-md shadow-lg">
      <nav className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-end">
        {/* Logo - Absolutely positioned to float independent of header height */}
        <Link href="/" className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-6 lg:left-8 flex items-center group z-10">
          <div className={`relative ${LOGO_SIZE_CLASSES}`}>
            <Image
              src="/logo.png"
              alt="WebWorld"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${pathname === link.href
                ? 'text-primary-300'
                : 'text-gray-300 hover:text-primary-300'
                }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-gray-300 hover:text-primary-300 transition-colors ml-4 z-10"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          )}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-24 left-0 right-0 bg-dark-950 border-t border-dark-800 md:hidden p-4 space-y-4 shadow-xl"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block text-base font-medium transition-colors ${pathname === link.href
                    ? 'text-primary-300'
                    : 'text-gray-300 hover:text-primary-300'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
