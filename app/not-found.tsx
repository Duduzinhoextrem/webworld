'use client'

import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4">
            <div className="text-center">
                <h1 className="text-9xl font-bold text-primary-300 mb-4">404</h1>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
                    Página não encontrada
                </h2>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                    A página que você está procurando não existe ou foi movida.
                    Como atualizamos nosso site recentemente, o link antigo pode não funcionar mais.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center px-8 py-4 bg-primary-300 hover:bg-primary-400 text-dark-950 font-semibold rounded-lg transition-all duration-300 hover:scale-105"
                >
                    Voltar para o Início
                </Link>
            </div>
        </div>
    )
}
