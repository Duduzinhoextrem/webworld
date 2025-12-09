'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const services = [
  {
    id: 'landing-page',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Landing Page',
    tag: 'Foco em Conversão',
    description: 'Página única otimizada para vendas e captura de leads. Ideal para tráfego pago.',
    features: [
      'Design Alta Conversão',
      'Carregamento Instantâneo',
      'Integração Pixel/Analytics',
      'Botão WhatsApp',
    ],
    price: 'A partir de R$ 800',
    delivery: '5–7 dias',
  },
  {
    id: 'sites-institucionais',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
    title: 'Sites Institucionais',
    description: 'A presença digital essencial para o seu negócio. Um site rápido, moderno e pronto para gerar resultados.',
    features: [
      'Site Institucional Profissional',
      'Design 100% Responsivo',
      'Botão de WhatsApp Integrado',
      'Otimização SEO Básica',
    ],
    price: 'A partir de R$ 990',
    delivery: '8–12 dias',
  },


  {
    id: 'pro',
    featured: true,
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Pacote Pro',
    tag: 'Mais Vendido',
    description: 'A solução completa para quem quer crescer com força. Mais páginas, mais desempenho e manutenção inclusa.',
    features: [
      'Tudo do Pacote Start',
      'Até 10 Páginas',
      'Blog / Área de Notícias',
      'Manutenção Mensal Inclusa',
      'SEO Avançada',
    ],
    price: 'A partir de R$ 1.800',
    delivery: '12–15 dias',
  },
  {
    id: 'manutencao',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    title: 'Manutenção',
    tag: 'Suporte Contínuo',
    description: 'Garanta que seu site esteja sempre seguro, rápido e atualizado, sem preocupações.',
    features: [
      'Atualizações de Segurança',
      'Backups Diários',
      'Monitoramento',
      'Suporte Prioritário (até 3x/mês)',
      'Ajustes e Melhorias (até 3x/mês)',
    ],
    price: 'A partir de R$ 300/mês',
    delivery: 'Início imediato',
  },

]

export default function ServicesPreview() {
  return (
    <section className="section py-20" id="servicos">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-4">
            NOSSOS SERVIÇOS
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
            Escolha o plano ideal para{' '}
            <span className="gradient-text">seu crescimento</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Desenvolvemos soluções personalizadas para cada etapa do seu negócio.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-dark-800 rounded-xl p-8 border ${service.featured
                ? 'border-primary-300/50 shadow-lg shadow-primary-300/10'
                : 'border-dark-700 hover:border-dark-600'
                } transition-all duration-300 hover:scale-105 h-full flex flex-col`}
            >
              {service.tag && (
                <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-bold rounded-full ${service.featured ? 'bg-primary-300 text-dark-950' : 'bg-dark-700 text-gray-300 border border-dark-600'}`}>
                  {service.tag}
                </div>
              )}

              <div className="flex-grow">
                <div className="text-primary-300 mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.description}</p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start space-x-2 text-sm text-gray-300">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="text-primary-300 mt-0.5 flex-shrink-0"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto">
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-dark-700">
                  <div>
                    <span className="text-xs text-gray-500 block">Investimento</span>
                    <span className="text-2xl font-bold text-white">{service.price}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{service.delivery}</span>
                  </div>
                </div>

                <Link
                  href="#contato"
                  className="block w-full text-center px-6 py-3 bg-dark-700 hover:bg-dark-600 text-white font-medium rounded-lg transition-colors hover:text-primary-300 hover:border-primary-300 border border-transparent"
                >
                  Tenho interesse
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

