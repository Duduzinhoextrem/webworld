'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

import { siteConfig } from '@/config/site'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Aqui você pode integrar com um serviço de formulário ou API
    const whatsappNumber = siteConfig.contact.whatsapp
    const message = encodeURIComponent(
      `Olá! Meu nome é ${formData.name}.\n` +
      `Email: ${formData.email}\n` +
      `Telefone: ${formData.phone}\n` +
      `Serviço de interesse: ${formData.service}\n\n` +
      `Mensagem: ${formData.message}`
    )
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank')
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-dark-800 rounded-xl p-8 border border-dark-700"
    >
      <h2 className="text-2xl font-bold text-white mb-6">Envie sua mensagem</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
            Nome completo *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-300 transition-colors"
            placeholder="Seu nome"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            E-mail *
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-300 transition-colors"
            placeholder="seu@email.com"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
            WhatsApp *
          </label>
          <input
            type="tel"
            id="phone"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-300 transition-colors"
            placeholder="(11) 99999-9999"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
            Serviço de interesse *
          </label>
          <select
            id="service"
            required
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-300 transition-colors"
          >
            <option value="">Selecione um serviço</option>
            <option value="Landing Page">Landing Page</option>
            <option value="Sites Institucionais">Sites Institucionais</option>
            <option value="Pacote Pro">Pacote Pro (Completo)</option>
            <option value="Manutenção">Manutenção de Site</option>
            <option value="Outro">Outro</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Mensagem *
          </label>
          <textarea
            id="message"
            required
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-300 transition-colors resize-none"
            placeholder="Conte-nos sobre seu projeto..."
          />
        </div>

        <button
          type="submit"
          className="w-full px-8 py-4 bg-primary-300 hover:bg-primary-400 text-dark-950 font-semibold rounded-lg transition-all duration-300 hover:scale-105"
        >
          Enviar via WhatsApp
        </button>
      </form>
    </motion.div>
  )
}

