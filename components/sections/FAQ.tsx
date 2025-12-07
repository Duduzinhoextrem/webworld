'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Quanto tempo leva para criar um site?',
    answer: 'Sites Institucionais (Start): 3-5 dias. Pacote Pro (Completo): 7-10 dias. Prazos contados após o recebimento do material.',
  },
  {
    question: 'E se eu já tiver o site e quiser apenas manutenção?',
    answer: 'Perfeito! Temos um plano exclusivo de manutenção para garantir segurança, backups e atualizações, mesmo que o site não tenha sido feito por nós (sujeito a análise).',
  },
  {
    question: 'O que está incluído no suporte?',
    answer: 'No plano de Manutenção, você tem direito a até 3 solicitações de suporte ou pequenos ajustes por mês, além de monitoramento de segurança 24/7.',
  },
  {
    question: 'Vocês criam o conteúdo do site?',
    answer: 'Sim! Utilizamos técnicas de copywriting e IA para criar textos persuasivos. Você só precisa nos explicar sobre seu negócio, e nós cuidamos da escrita.',
  },
  {
    question: 'O site funciona bem no celular?',
    answer: 'Com certeza. Desenvolvemos com mentalidade "mobile-first". Seu site será rápido e perfeito em qualquer tamanho de tela.',
  },
  {
    question: 'Posso atualizar o site sozinho?',
    answer: 'Sim. No Pacote Pro, você tem acesso a um painel para postar notícias ou editar conteúdos básicos. Damos treinamento na entrega.',
  },
  {
    question: 'Como funciona o pagamento?',
    answer: '50% para iniciar o projeto e 50% na entrega final (após sua aprovação). Aceitamos PIX e cartão de crédito.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="section py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-4">
            Dúvidas Frequentes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Perguntas <span className="gradient-text">comuns</span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-dark-800 rounded-lg border border-dark-700 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-dark-700 transition-colors"
              >
                <span className="font-semibold text-white pr-4">{faq.question}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className={`text-primary-300 transition-transform flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''
                    }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-gray-400">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

