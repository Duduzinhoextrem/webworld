'use client'

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <html>
            <body>
                <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
                    <div className="text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                            Erro Crítico
                        </h2>
                        <p className="text-gray-400 mb-8">
                            Ocorreu um erro inesperado. Por favor, recarregue a página.
                        </p>
                        <button
                            onClick={() => reset()}
                            className="inline-flex items-center px-6 py-3 bg-teal-400 hover:bg-teal-500 text-gray-950 font-semibold rounded-lg transition-colors"
                        >
                            Tentar novamente
                        </button>
                    </div>
                </div>
            </body>
        </html>
    )
}
