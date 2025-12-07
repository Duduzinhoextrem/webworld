'use client'

import { useEffect } from 'react'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error)
    }, [error])

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark-950 px-4">
            <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Algo deu errado!
                </h2>
                <p className="text-gray-400 mb-8">
                    Não foi possível carregar esta seção. Tente novamente.
                </p>
                <button
                    onClick={reset}
                    className="inline-flex items-center px-6 py-3 bg-primary-300 hover:bg-primary-400 text-dark-950 font-semibold rounded-lg transition-colors"
                >
                    Tentar novamente
                </button>
            </div>
        </div>
    )
}
