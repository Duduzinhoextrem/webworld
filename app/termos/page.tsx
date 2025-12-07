export default function TermosPage() {
    return (
        <main className="pt-48 pb-16 min-h-screen bg-dark-950">
            <div className="container mx-auto px-4 max-w-4xl">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">
                    Termos de Uso
                </h1>

                <div className="space-y-8 text-gray-300 leading-relaxed">
                    <section>
                        <p className="text-sm text-gray-500 mb-8">
                            Última Atualização: 7 de Dezembro de 2024
                        </p>
                        <p className="mb-6">
                            Estes Termos e Condições de Uso ("Termos") regem o acesso e a utilização dos serviços de desenvolvimento web, manutenção e correlatos ("Serviços") oferecidos pela <strong>WebWorld</strong>, atuando como profissional liberal ("WebWorld"), por qualquer pessoa física ou jurídica ("Cliente").
                        </p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">1. ACEITAÇÃO DOS TERMOS</h2>

                        <p><strong>1.1. Aceitação Integral.</strong> Ao acessar, utilizar ou contratar qualquer Serviço da WebWorld, o Cliente declara ter lido, compreendido e concordado integralmente com estes Termos. A aceitação destes Termos é condição indispensável para a utilização dos Serviços.</p>

                        <p><strong>1.2. Contrato Individual.</strong> Estes Termos são complementados por um Contrato de Prestação de Serviços, Proposta Comercial ou Termo de Adesão ao Plano de Manutenção individual ("Contrato Individual") que detalha o escopo, prazos, valores e especificações técnicas do serviço contratado. Em caso de conflito entre estes Termos e o Contrato Individual, as disposições do Contrato Individual prevalecerão.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">2. SERVIÇOS PRESTADOS</h2>

                        <p><strong>2.1. Escopo dos Serviços.</strong> A WebWorld oferece serviços de desenvolvimento e manutenção de sites, estruturados nos seguintes pacotes principais, cujos detalhes técnicos e escopo final serão definidos no Contrato Individual:</p>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm border-collapse border border-dark-700 rounded-lg">
                                <thead className="bg-dark-800 text-white">
                                    <tr>
                                        <th className="p-3 border border-dark-700">Pacote</th>
                                        <th className="p-3 border border-dark-700">Descrição Principal</th>
                                        <th className="p-3 border border-dark-700">Modalidade</th>
                                    </tr>
                                </thead>
                                <tbody className="text-gray-300">
                                    <tr>
                                        <td className="p-3 border border-dark-700 font-bold">Sites Institucionais (Start)</td>
                                        <td className="p-3 border border-dark-700">Criação de site básico, geralmente one-page ou multipage com estrutura simplificada.</td>
                                        <td className="p-3 border border-dark-700">Projeto (Pagamento único)</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border border-dark-700 font-bold">Pacote Pro</td>
                                        <td className="p-3 border border-dark-700">Criação de site completo, com maior robustez, funcionalidades avançadas (ex: blog, notícias) e otimização.</td>
                                        <td className="p-3 border border-dark-700">Projeto (Pagamento único)</td>
                                    </tr>
                                    <tr>
                                        <td className="p-3 border border-dark-700 font-bold">Manutenção</td>
                                        <td className="p-3 border border-dark-700">Serviço mensal contínuo focado em atualização, segurança, backups e pequenos ajustes.</td>
                                        <td className="p-3 border border-dark-700">Assinatura (Mensal)</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p><strong>2.2. Obrigações da WebWorld.</strong> A WebWorld se obriga a: a) Executar os Serviços com diligência, técnica e profissionalismo, em conformidade com as especificações e prazos estabelecidos no Contrato Individual. b) Manter o Cliente informado sobre o progresso do projeto ou a execução dos serviços de manutenção.</p>

                        <p><strong>2.3. Obrigações do Cliente.</strong> O Cliente se obriga a: a) Fornecer, em tempo hábil, todo o conteúdo (textos, imagens, logotipos, etc.), acessos e informações necessárias para a execução dos Serviços. b) Realizar as aprovações e fornecer feedback dentro dos prazos estipulados, sob pena de impactar o cronograma de entrega do projeto. c) Garantir que o conteúdo fornecido não viola direitos de terceiros ou leis aplicáveis.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">3. SUPORTE E MANUTENÇÃO</h2>

                        <p><strong>3.1. Escopo do Suporte (Pacote Manutenção).</strong> Para Clientes que contratarem o Pacote Manutenção, o suporte inclui, mas não se limita a: a) Atualizações de segurança e de software (CMS, plugins, frameworks). b) Realização de backups periódicos do site. c) Monitoramento básico de uptime e performance.</p>

                        <p><strong>3.2. Limite de Ajustes.</strong> O Pacote Manutenção inclui um limite de <strong>3 (três) solicitações</strong> de pequenos ajustes, alterações de conteúdo ou suporte técnico por mês. a) Pequenos Ajustes são definidos como alterações que não exigem mais de 30 minutos de trabalho técnico por solicitação. b) Solicitações Excedentes ou o desenvolvimento de novas funcionalidades, módulos ou layouts que extrapolem o limite de tempo ou escopo serão orçados e cobrados à parte, mediante aprovação prévia do Cliente.</p>

                        <p><strong>3.3. Suporte para Projetos (Start e Pro).</strong> Após a entrega final e aprovação dos projetos (Pacotes Start e Pro), o suporte técnico para correção de bugs será regido pela cláusula de Garantia (item 5.1). Qualquer outra solicitação de alteração ou suporte será tratada como novo serviço e orçada à parte.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">4. CONDIÇÕES DE PAGAMENTO E CANCELAMENTO</h2>

                        <p><strong>4.1. Projetos (Start e Pro).</strong> Os pagamentos para os serviços de desenvolvimento de projetos são realizados da seguinte forma, salvo acordo contrário no Contrato Individual: a) 50% (Cinquenta por cento) do valor total na contratação (entrada). b) 50% (Cinquenta por cento) do valor total na entrega final aprovada, antes da publicação em ambiente de produção.</p>

                        <p><strong>4.2. Manutenção (Assinatura).</strong> Os planos de manutenção são cobrados mensalmente, de forma antecipada, por meio de chave PIX ou boleto bancário, conforme acordado no Termo de Adesão.</p>

                        <p><strong>4.3. Atraso no Pagamento.</strong> O atraso no pagamento de qualquer parcela ou mensalidade sujeitará o Cliente à incidência de multa de 2% (dois por cento) e juros de mora de 1% (um por cento) ao mês. a) Para Projetos, o atraso implica na suspensão imediata dos Serviços e na retenção da entrega final. b) Para Manutenção, o atraso superior a 5 (cinco) dias implica na suspensão imediata do suporte e dos serviços de manutenção, podendo levar ao cancelamento do plano.</p>

                        <p><strong>4.4. Cancelamento e Reembolso.</strong> a) Projetos: Em caso de cancelamento pelo Cliente após o início do desenvolvimento, o valor já pago não será reembolsado. O Cliente será responsável pelo pagamento de uma taxa proporcional ao trabalho já realizado, conforme detalhado no Contrato Individual. b) Manutenção: O cancelamento do plano de manutenção pode ser solicitado a qualquer momento, mas não haverá reembolso de valores já pagos referentes ao mês em curso.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">5. PROPRIEDADE INTELECTUAL E GARANTIAS</h2>

                        <p><strong>5.1. Cessão de Direitos ao Cliente.</strong> Após a quitação total do valor do projeto, a WebWorld cede ao Cliente os direitos autorais patrimoniais sobre o design gráfico, a estrutura de conteúdo e o código-fonte específico desenvolvidos exclusivamente para o projeto.</p>

                        <p><strong>5.2. Exceções à Cessão.</strong> A cessão de direitos não se aplica a: a) Ferramentas e Bibliotecas de Terceiros: Frameworks, bibliotecas, softwares de código aberto (open-source) e quaisquer outros componentes de terceiros utilizados no desenvolvimento, cujos direitos de uso são regidos pelas licenças originais. b) Propriedade Intelectual da WebWorld: Ferramentas, metodologias, códigos-base e ativos de propriedade intelectual pré-existentes ou de uso geral da WebWorld.</p>

                        <p><strong>5.3. Garantia de Funcionamento (Projetos).</strong> A WebWorld oferece uma garantia de 90 (noventa) dias a partir da data de entrega final contra defeitos de programação (bugs) que comprometam o funcionamento do site conforme as especificações do Contrato Individual. Esta garantia não cobre problemas decorrentes de: a) Alterações no código-fonte realizadas pelo Cliente ou terceiros. b) Problemas em serviços de terceiros (hospedagem, domínio, APIs externas). c) Uso indevido ou fora das especificações.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">6. RESPONSABILIDADES E LIMITAÇÃO</h2>

                        <p><strong>6.1. Conteúdo do Cliente.</strong> A WebWorld não se responsabiliza pelo conteúdo (textos, imagens, vídeos, etc.) publicado pelo Cliente em seu site. O Cliente é o único responsável pela legalidade, veracidade e adequação do conteúdo, bem como por quaisquer violações de direitos autorais ou de imagem.</p>

                        <p><strong>6.2. Serviços de Terceiros.</strong> A WebWorld não se responsabiliza por instabilidades, interrupções, falhas ou problemas de segurança causados por serviços de terceiros essenciais ao funcionamento do site, tais como: a) Servidores de hospedagem externos contratados pelo Cliente. b) Registro de domínio. c) Gateways de pagamento ou APIs externas.</p>

                        <p><strong>6.3. Limitação de Responsabilidade.</strong> A WebWorld não será responsável por quaisquer danos indiretos, lucros cessantes, perda de dados ou quaisquer outras perdas financeiras resultantes do uso ou da incapacidade de usar os Serviços. Em qualquer caso, a responsabilidade total da WebWorld perante o Cliente, por qualquer causa, será limitada ao valor total pago pelo Cliente à WebWorld pelo Serviço específico que deu origem à reclamação.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">7. POLÍTICA DE PRIVACIDADE E TRATAMENTO DE DADOS (LGPD)</h2>

                        <p><strong>7.1. Confidencialidade.</strong> Ambas as partes se comprometem a manter sigilo sobre todas as informações técnicas, comerciais, financeiras e estratégicas da outra parte, obtidas em razão da execução dos Serviços.</p>

                        <p><strong>7.2. Tratamento de Dados Pessoais.</strong> A WebWorld se compromete a cumprir a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 - LGPD) no tratamento de dados pessoais a que tiver acesso.</p>

                        <p><strong>7.3. Papéis na LGPD.</strong> O Cliente é o Controlador dos dados pessoais coletados em seu site (dados de usuários finais, clientes do Cliente, etc.). A WebWorld atuará como Operadora desses dados, tratando-os apenas conforme as instruções do Cliente e estritamente para a finalidade de execução dos Serviços (ex: manutenção de banco de dados, instalação de formulários).</p>

                        <p><strong>7.4. Política de Privacidade do Cliente.</strong> O Cliente é o único responsável por elaborar, manter e disponibilizar em seu site uma Política de Privacidade clara e acessível, em conformidade com a LGPD e demais legislações aplicáveis, informando aos seus usuários sobre a coleta, uso e tratamento de seus dados.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className="text-xl font-bold text-white">8. DISPOSIÇÕES GERAIS</h2>

                        <p><strong>8.1. Lei Aplicável e Foro.</strong> Estes Termos são regidos pelas leis da República Federativa do Brasil. As partes elegem o Foro da Comarca de domicílio da WebWorld para dirimir quaisquer dúvidas ou litígios decorrentes destes Termos, renunciando a qualquer outro, por mais privilegiado que seja.</p>

                        <p><strong>8.2. Atualização dos Termos.</strong> A WebWorld reserva-se o direito de modificar estes Termos a qualquer momento, mediante aviso prévio ao Cliente. As modificações entrarão em vigor na data de sua publicação.</p>
                    </section>
                </div>
            </div>
        </main>
    )
}
