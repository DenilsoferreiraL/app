'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar, Heart, Users, Sparkles, CheckCircle2, Star, Clock, Award, Target, Menu, X } from 'lucide-react'
import { useState } from 'react'

const services = [
  {
    title: 'Cerimonial Completo',
    description: 'Planejamento integral do seu evento, desde a concepção até a execução final, garantindo cada detalhe pensado com carinho e precisão.',
    icon: Heart,
    features: [
      'Reunião inicial para entender expectativas',
      'Desenvolvimento de conceito personalizado',
      'Gestão completa de orçamento',
      'Seleção e coordenação de fornecedores',
      'Cronograma detalhado de todas as etapas',
      'Coordenação total no dia do evento',
      'Acompanhamento pós-evento',
    ],
  },
  {
    title: 'Assessoria do Dia',
    description: 'Coordenação completa no dia do evento, permitindo que você aproveite cada momento enquanto cuido de toda a logística e timing.',
    icon: CheckCircle2,
    features: [
      'Briefing completo pré-evento',
      'Coordenação de fornecedores no dia',
      'Gestão de cronograma e timing',
      'Resolução de imprevistos',
      'Coordenação de entrada/saída',
      'Suporte durante todo o evento',
      'Checklist final e fechamento',
    ],
  },
  {
    title: 'Planejamento Estratégico',
    description: 'Desenvolvimento de cronograma detalhado, gestão de orçamento e alinhamento de expectativas para um evento memorável.',
    icon: Calendar,
    features: [
      'Análise de viabilidade e orçamento',
      'Cronograma macro de preparação',
      'Definição de estilo e conceito',
      'Pesquisa de locais e fornecedores',
      'Criação de moodboard visual',
      'Timeline detalhado do evento',
      'Plano de contingência',
    ],
  },
  {
    title: 'Curadoria de Fornecedores',
    description: 'Seleção criteriosa dos melhores profissionais do mercado, alinhados ao estilo e orçamento do seu evento.',
    icon: Users,
    features: [
      'Pesquisa de fornecedores qualificados',
      'Análise de portfólios e referências',
      'Negociação de propostas',
      'Alinhamento de expectativas',
      'Gestão de contratos',
      'Acompanhamento de prazos',
      'Coordenação entre fornecedores',
    ],
  },
  {
    title: 'Gestão de Cronograma',
    description: 'Organização minuciosa de todas as etapas, ensaios e prazos, garantindo tranquilidade em todo o processo.',
    icon: Sparkles,
    features: [
      'Cronograma completo de preparação',
      'Timeline do dia do evento',
      'Gestão de prazos e entregas',
      'Coordenação de ensaios',
      'Controle de pagamentos',
      'Reuniões de alinhamento',
      'Checklist detalhado',
    ],
  },
  {
    title: 'Coordenação Total',
    description: 'Gerenciamento completo de fornecedores, equipe e logística, assegurando que tudo flua perfeitamente.',
    icon: Star,
    features: [
      'Gestão de toda a equipe',
      'Coordenação de montagem',
      'Supervisão de decoração',
      'Gestão de som e iluminação',
      'Coordenação de buffet e bar',
      'Controle de protocolo',
      'Resolução de imprevistos',
    ],
  },
]

const additionalServices = [
  {
    title: 'Consultoria Pontual',
    description: 'Orientação especializada para dúvidas específicas sobre seu evento',
    icon: Target,
  },
  {
    title: 'Elaboração de Roteiro',
    description: 'Criação de roteiro detalhado com timing e sequência de atividades',
    icon: Clock,
  },
  {
    title: 'Treinamento de Equipe',
    description: 'Capacitação de equipes para atendimento e protocolo de eventos',
    icon: Award,
  },
]

export default function ServicosPage() {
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
              <Link href="/servicos" className="text-gray-900 font-semibold">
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
              <Link href="/servicos" className="block font-semibold" onClick={() => setIsOpen(false)}>Serviços</Link>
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
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Nossos Serviços</h1>
            <div className="w-20 h-1 bg-[#cbe7fe] mx-auto mb-8" />
            <p className="text-xl text-gray-700">
              Soluções completas e personalizadas para transformar seu evento em uma experiência inesquecível
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-12 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-0">
                    <div className="grid md:grid-cols-3 gap-6">
                      <div className="bg-[#cbe7fe]/20 p-8 flex flex-col justify-center items-center text-center">
                        <div className="w-20 h-20 bg-[#cbe7fe] rounded-full flex items-center justify-center mb-4">
                          <Icon className="w-10 h-10 text-gray-900" />
                        </div>
                        <h3 className="text-2xl font-serif font-bold">{service.title}</h3>
                      </div>
                      <div className="md:col-span-2 p-8">
                        <p className="text-gray-700 mb-6">{service.description}</p>
                        <h4 className="font-semibold mb-3">O que está incluído:</h4>
                        <ul className="space-y-2">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start">
                              <CheckCircle2 className="w-5 h-5 text-[#005303] mr-2 flex-shrink-0 mt-0.5" />
                              <span className="text-gray-600">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Serviços Adicionais</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {additionalServices.map((service, index) => {
                const Icon = service.icon
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-[#cbe7fe] rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-gray-900" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                      <p className="text-gray-600">{service.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Como Funciona</h2>
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-[#cbe7fe] flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Entre em Contato</h3>
                  <p className="text-gray-600">
                    Agende uma reunião inicial para conversarmos sobre seu evento e suas expectativas.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-[#cbe7fe] flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Proposta Personalizada</h3>
                  <p className="text-gray-600">
                    Após entender suas necessidades, elaboro uma proposta sob medida com serviços e investimento.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-[#cbe7fe] flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Planejamento</h3>
                  <p className="text-gray-600">
                    Iniciamos o planejamento detalhado, definindo cada aspecto do seu evento.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-[#cbe7fe] flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Execução Perfeita</h3>
                  <p className="text-gray-600">
                    No dia do evento, coordeno tudo para que você apenas aproveite cada momento.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#cbe7fe]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">Pronto para Começar?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Entre em contato e vamos conversar sobre como posso ajudar a criar o evento perfeito
          </p>
          <Link href="/contato">
            <Button size="lg" className="text-lg px-8 py-6 bg-gray-900 text-white hover:bg-gray-800">
              Solicitar Atendimento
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