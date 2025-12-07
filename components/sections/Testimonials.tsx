'use client'

import { motion } from 'framer-motion'

const testimonials = [
    {
        name: 'Roberto Silva',
        company: 'Construtora Silva',
        text: 'A WebWorld revolucionou a forma como captamos clientes. O site ficou incrível e os pedidos via WhatsApp não param de chegar.',
        initial: 'R'
    },
    {
        name: 'Ana Cláudia',
        company: 'Doces Gourmet',
        text: 'Eu precisava de algo rápido e profissional. Em 5 dias meu catálogo estava no ar e já fiz vendas no primeiro dia.',
        initial: 'A'
    },
    {
        name: 'Marcos Oliveira',
        company: 'Tech Solutions',
        text: 'O suporte deles é diferenciado. Qualquer dúvida que tenho, me respondem na hora. Recomendo demais!',
        initial: 'M'
    }
]

export default function Testimonials() {
    return (
        <section className="py-20 bg-dark-900 border-t border-dark-800">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-4">
                        Depoimentos
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        O que nossos <span className="gradient-text">clientes dizem</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Histórias reais de quem transformou seu negócio com um site profissional.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-dark-950 p-8 rounded-2xl border border-dark-800 relative group hover:border-primary-300/30 transition-colors"
                        >
                            <div className="text-primary-300 text-4xl mb-4 font-serif">"</div>
                            <p className="text-gray-300 mb-6 italic">{item.text}</p>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-300 to-primary-600 flex items-center justify-center text-dark-950 font-bold text-xl">
                                    {item.initial}
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">{item.name}</h4>
                                    <p className="text-sm text-primary-300">{item.company}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
