'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

import { siteConfig } from '@/config/site'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center pt-32 sm:pt-40 md:pt-48 pb-16 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-6"
            >
              Design. Performance. Resultado.
            </motion.span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Transforme visitantes em{' '}
              <span className="gradient-text">clientes</span> com um site de alta performance
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 leading-relaxed">
              Design exclusivo, tecnologia moderna e o suporte que você sempre quis. Sem a burocracia de grandes agências, com a agilidade que seu negócio precisa.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link
                href={`${siteConfig.links.whatsapp}?text=Olá! Gostaria de criar um site para meu negócio.`}
                target="_blank"
                className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-primary-300 hover:bg-primary-400 text-dark-950 font-semibold rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-primary-300/20 text-sm sm:text-base"
              >
                Falar no WhatsApp
                <svg className="ml-2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </Link>
            </div>

            <div className="flex flex-wrap gap-6">
              {[
                'Resposta em até 4h úteis',
                'Entrega rápida',
                'Textos incluídos',
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-center space-x-2 text-gray-400"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary-300">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-dark-800 to-dark-900 rounded-2xl p-8 shadow-2xl border border-dark-700">
              <div className="bg-dark-950 rounded-lg overflow-hidden">
                <div className="bg-dark-800 h-12 flex items-center px-4 space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-dark-700 rounded w-3/4 animate-pulse" />
                  <div className="h-4 bg-dark-700 rounded w-1/2 animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="h-32 bg-gradient-to-br from-primary-300/20 to-primary-400/20 rounded-lg mt-4" />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-primary-300/20 rounded-full blur-2xl animate-float" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

