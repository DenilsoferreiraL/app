'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

export default function PrivacidadePage() {
  const [isOpen, setIsOpen] = useState(false)
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
              Isabella Martins
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900 transition-colors">
                Home
              </Link>
              <Link href="/sobre" className="text-gray-700 hover:text-gray-900 transition-colors">
                Sobre
              </Link>
              <Link href="/servicos" className="text-gray-700 hover:text-gray-900 transition-colors">
                Serviços
              </Link>
              <Link href="/portfolio" className="text-gray-700 hover:text-gray-900 transition-colors">
                Portfólio
              </Link>
              <Link href="/contato">
                <Button className="bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">
                  Contato
                </Button>
              </Link>
            </div>
            <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {isOpen && (
            <div className="md:hidden py-4 space-y-4">
              <Link href="/" className="block" onClick={() => setIsOpen(false)}>Home</Link>
              <Link href="/sobre" className="block" onClick={() => setIsOpen(false)}>Sobre</Link>
              <Link href="/servicos" className="block" onClick={() => setIsOpen(false)}>Serviços</Link>
              <Link href="/portfolio" className="block" onClick={() => setIsOpen(false)}>Portfólio</Link>
              <Link href="/contato" className="block" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">Contato</Button>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#cbe7fe]/30 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Política de Privacidade</h1>
            <div className="w-20 h-1 bg-[#cbe7fe] mx-auto mb-8" />
            <p className="text-lg text-gray-600">
              Última atualização: {new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <div className="space-y-8 text-gray-700">
              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">1. Introdução</h2>
                <p>
                  A Isabella Martins Cerimonial ("nós", "nosso" ou "nos") está comprometida em proteger e respeitar sua privacidade. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações pessoais quando você visita nosso site ou utiliza nossos serviços.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">2. Informações que Coletamos</h2>
                <p>Podemos coletar e processar os seguintes dados sobre você:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Nome completo</li>
                  <li>Endereço de e-mail</li>
                  <li>Número de telefone/WhatsApp</li>
                  <li>Informações sobre o evento que deseja organizar</li>
                  <li>Qualquer outra informação que você escolher nos fornecer</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">3. Como Usamos Suas Informações</h2>
                <p>Utilizamos suas informações para:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Responder às suas solicitações e fornecer orçamentos</li>
                  <li>Planejar e executar os serviços de cerimonial contratados</li>
                  <li>Comunicar sobre detalhes do evento</li>
                  <li>Melhorar nossos serviços e atendimento ao cliente</li>
                  <li>Enviar informações sobre nossos serviços (com seu consentimento)</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">4. Compartilhamento de Informações</h2>
                <p>
                  Não vendemos, alugamos ou comercializamos suas informações pessoais para terceiros. Podemos compartilhar suas informações apenas com:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Fornecedores e parceiros necessários para a realização do seu evento</li>
                  <li>Prestadores de serviços que nos auxiliam nas operações do negócio</li>
                  <li>Autoridades legais, quando exigido por lei</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">5. Segurança de Dados</h2>
                <p>
                  Implementamos medidas de segurança adequadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição. No entanto, nenhum método de transmissão pela internet ou armazenamento eletrônico é 100% seguro.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">6. Retenção de Dados</h2>
                <p>
                  Mantemos suas informações pessoais apenas pelo tempo necessário para cumprir os propósitos descritos nesta política, a menos que um período de retenção mais longo seja exigido ou permitido por lei.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">7. Seus Direitos</h2>
                <p>De acordo com a LGPD (Lei Geral de Proteção de Dados), você tem o direito de:</p>
                <ul className="list-disc pl-6 space-y-2 mt-3">
                  <li>Acessar suas informações pessoais que possuímos</li>
                  <li>Solicitar a correção de informações imprecisas</li>
                  <li>Solicitar a exclusão de suas informações</li>
                  <li>Revogar seu consentimento para o uso de suas informações</li>
                  <li>Solicitar a portabilidade de seus dados</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">8. Cookies</h2>
                <p>
                  Nosso site pode usar cookies para melhorar sua experiência de navegação. Cookies são pequenos arquivos armazenados no seu dispositivo que nos ajudam a entender como você usa nosso site. Você pode configurar seu navegador para recusar cookies, mas isso pode afetar sua experiência no site.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">9. Links para Sites de Terceiros</h2>
                <p>
                  Nosso site pode conter links para sites de terceiros. Não somos responsáveis pelas práticas de privacidade ou conteúdo desses sites. Recomendamos que você leia as políticas de privacidade de cada site que visitar.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">10. Menores de Idade</h2>
                <p>
                  Nossos serviços não são direcionados a menores de 18 anos. Não coletamos intencionalmente informações pessoais de menores. Se você é pai ou responsável e acredita que seu filho nos forneceu informações pessoais, entre em contato conosco.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">11. Alterações nesta Política</h2>
                <p>
                  Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos você sobre quaisquer alterações publicando a nova política nesta página e atualizando a data de "Última atualização".
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-serif font-bold mb-4 text-gray-900">12. Contato</h2>
                <p>
                  Se você tiver dúvidas sobre esta Política de Privacidade ou sobre como tratamos suas informações pessoais, entre em contato conosco:
                </p>
                <ul className="list-none pl-0 space-y-2 mt-3">
                  <li><strong>WhatsApp:</strong> {whatsappNumber}</li>
                  <li><strong>E-mail:</strong> contato@isabellamartins.com</li>
                </ul>
              </div>

              <div className="bg-[#cbe7fe]/20 rounded-lg p-6 mt-8">
                <p className="text-sm">
                  <strong>Nota:</strong> Esta política de privacidade está em conformidade com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018) e outras legislações aplicáveis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#cbe7fe]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold mb-6">Tem alguma dúvida?</h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            Estou disponível para esclarecer qualquer questão sobre privacidade e proteção de dados
          </p>
          <Link href="/contato">
            <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800">
              Entre em Contato
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-serif font-bold mb-4">Isabella Martins</h3>
              <p className="text-gray-600">
                Cerimonialista especializada em transformar momentos especiais em memórias inesquecíveis.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><Link href="/sobre" className="text-gray-600 hover:text-gray-900">Sobre</Link></li>
                <li><Link href="/servicos" className="text-gray-600 hover:text-gray-900">Serviços</Link></li>
                <li><Link href="/portfolio" className="text-gray-600 hover:text-gray-900">Portfólio</Link></li>
                <li><Link href="/contato" className="text-gray-600 hover:text-gray-900">Contato</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <p className="text-gray-600 mb-2">WhatsApp: {whatsappNumber}</p>
              <Link href={`https://wa.me/${whatsappNumber?.replace(/[^0-9]/g, '')}`} target="_blank" rel="noopener noreferrer">
                <Button className="mt-2 bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">
                  Fale Comigo
                </Button>
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-600 text-sm">
            <p>&copy; {new Date().getFullYear()} Isabella Martins Cerimonial. Todos os direitos reservados.</p>
            <Link href="/privacidade" className="hover:text-gray-900 ml-2">Política de Privacidade</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}