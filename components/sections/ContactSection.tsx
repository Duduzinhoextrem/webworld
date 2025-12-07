'use client'

import { motion } from 'framer-motion'
import ContactForm from './ContactForm'
import ContactInfo from './ContactInfo'

export default function ContactSection() {
    return (
        <section className="section py-20" id="contato">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="inline-block px-4 py-2 bg-primary-300/10 border border-primary-300/20 rounded-full text-primary-300 text-sm font-medium mb-4">
                        Contato
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Vamos tirar seu projeto <span className="gradient-text">do papel?</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Fale conosco pelo WhatsApp, E-mail ou preencha o formulário abaixo.
                        Respondemos em até 4 horas úteis.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Info (WhatsApp, Email) */}
                    <ContactInfo />

                    {/* Contact Form */}
                    <div className="bg-dark-800 rounded-xl p-6 sm:p-8 border border-dark-700">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    )
}
