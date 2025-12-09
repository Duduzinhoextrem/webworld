'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Alinhamento',
    description: 'Entendemos seu objetivo de negócio, público-alvo e preferências, não apenas seu gosto por cores.',
  },
  {
    number: '02',
    title: 'Desenvolvimento Ágil',
    description: 'Você acompanha o progresso de perto. Nada é publicado sem sua aprovação total.',
  },
  {
    number: '03',
    title: 'Lançamento & Suporte',
    description: 'Seu site no ar com segurança. Receba treinamento para assumir o controle ou conte com nossa gestão.',
  },
]

export default function Process() {
  return (
    <section className="section py-20 bg-dark-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-4">
            Processo
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Do contrato à entrega em{' '}
            <span className="gradient-text">3 passos</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 z-0">
                {index < steps.length - 1 && (
                  <div className="absolute top-0 right-[-50%] w-full h-full bg-gradient-to-r from-primary-300/20 via-primary-300/50 to-primary-300/20" />
                )}
              </div>

              <div className="relative bg-dark-800 rounded-xl p-6 border border-dark-700 h-full z-10 transition-transform duration-300 hover:-translate-y-2 hover:border-primary-300/30">
                <div className="text-4xl font-bold gradient-text mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

