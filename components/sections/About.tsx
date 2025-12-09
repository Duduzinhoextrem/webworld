'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
    return (
        <section className="section py-20 bg-dark-900">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-4">
                            Sobre Nós
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                            Sua parceria digital <span className="gradient-text">direta e eficiente</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                            A WebWorld nasceu para acabar com a complexidade. Você não precisa entender de código, precisa de um site que funcione e traga resultados.
                        </p>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Aqui você fala direto com quem resolve. Sem gerentes de conta, sem repasses demorados. Apenas soluções reais para o seu negócio crescer na internet.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-dark-800 p-4 rounded-lg border border-dark-700">
                                <h4 className="text-white font-bold mb-1">Transparência</h4>
                                <p className="text-sm text-gray-400">Sem custos ocultos ou letras miúdas.</p>
                            </div>
                            <div className="bg-dark-800 p-4 rounded-lg border border-dark-700">
                                <h4 className="text-white font-bold mb-1">Compromisso</h4>
                                <p className="text-sm text-gray-400">Entregamos o que prometemos, no prazo.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="relative aspect-square rounded-2xl overflow-hidden border border-dark-600 group">
                            <Image
                                src="/about-visual.png"
                                alt="Processo WebWorld"
                                fill
                                className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <p className="text-white font-medium text-center text-lg leading-snug">
                                    "Nossa missão é descomplicar o digital para você focar no seu negócio."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
