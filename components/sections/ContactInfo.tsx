'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

import { siteConfig } from '@/config/site'

const contactMethods = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
    title: 'WhatsApp',
    description: 'Resposta em até 4 horas úteis',
    link: `${siteConfig.links.whatsapp}?text=Olá! Gostaria de mais informações sobre os sites.`,
    linkText: 'Falar agora',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    title: 'E-mail',
    description: siteConfig.contact.email,
    link: `mailto:${siteConfig.contact.email}`,
    linkText: 'Enviar e-mail',
  },
]

const info = [
  {
    title: 'Horário de Atendimento',
    content: 'Segunda a Sexta: 9h às 18h\nSábado: 9h às 13h',
  },
  {
    title: 'Tempo de Resposta',
    content: 'Garantimos resposta em até 4 horas úteis durante o horário comercial.',
  },
  {
    title: 'Formas de Pagamento',
    content: 'PIX, Transferência Bancária e Cartão de Crédito.\n50% na contratação + 50% na entrega.',
  },
]

export default function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <div className="bg-dark-800 rounded-xl p-8 border border-dark-700">
        <h2 className="text-2xl font-bold text-white mb-6">Informações de Contato</h2>
        <div className="space-y-6">
          {contactMethods.map((method) => (
            <div key={method.title} className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-300/10 rounded-lg flex items-center justify-center text-primary-300">
                {method.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold mb-1">{method.title}</h3>
                <p className="text-gray-400 text-sm mb-2">{method.description}</p>
                <Link
                  href={method.link}
                  className="text-primary-300 hover:text-primary-400 text-sm font-medium transition-colors"
                >
                  {method.linkText} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-dark-800 rounded-xl p-8 border border-dark-700">
        <h2 className="text-2xl font-bold text-white mb-6">Informações Importantes</h2>
        <div className="space-y-6">
          {info.map((item) => (
            <div key={item.title}>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm whitespace-pre-line">{item.content}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

