'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, Star, Award, Users, Menu, X } from 'lucide-react'
import { useState } from 'react'

export default function SobrePage() {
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
              <Link href="/sobre" className="text-gray-900 font-semibold">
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
              <Link href="/sobre" className="block font-semibold" onClick={() => setIsOpen(false)}>Sobre</Link>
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
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Sobre Isabella Martins</h1>
            <div className="w-20 h-1 bg-[#cbe7fe] mx-auto mb-8" />
            <p className="text-xl text-gray-700">
              Transformando sonhos em realidade através de organização impecável e sensibilidade estética
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1649728548818-869335dc42ef"
                alt="Isabella Martins"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Minha Trajetória</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Há mais de uma década dedico minha vida à arte de criar eventos memoráveis. Minha jornada começou com uma paixão intensa por detalhes, organização e pelo desejo de transformar momentos especiais em experiências inesquecíveis.
                </p>
                <p>
                  Ao longo dos anos, tive o privilégio de coordenar centenas de eventos, desde casamentos intimistas até grandes celebrações corporativas. Cada projeto é uma nova história, um novo desafio que abraço com dedicação e entusiasmo.
                </p>
                <p>
                  Minha formação em Gestão de Eventos e especializações em cerimonial e protocolo, aliadas à experiência prática, me permitem oferecer um serviço completo e personalizado, sempre alinhado às expectativas e sonhos dos meus clientes.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="max-w-6xl mx-auto mb-20">
            <h2 className="text-3xl font-serif font-bold text-center mb-12">Meus Valores</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#cbe7fe] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Dedicação</h3>
                  <p className="text-gray-600">
                    Cada evento recebe atenção total e cuidado com todos os detalhes
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#cbe7fe] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Excelência</h3>
                  <p className="text-gray-600">
                    Busco sempre a perfeição em cada elemento do seu evento
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#cbe7fe] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Profissionalismo</h3>
                  <p className="text-gray-600">
                    Seriedade, pontualidade e comprometimento em todas as etapas
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-[#cbe7fe] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-900" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Personalização</h3>
                  <p className="text-gray-600">
                    Cada evento é único e reflete a essência de quem celebra
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Philosophy */}
          <div className="max-w-4xl mx-auto mb-20">
            <h2 className="text-3xl font-serif font-bold text-center mb-8">Minha Filosofia de Trabalho</h2>
            <div className="bg-[#cbe7fe]/20 rounded-lg p-8 md:p-12">
              <p className="text-lg text-gray-700 mb-4">
                Acredito que cada evento é uma oportunidade única de criar memórias que durarão para sempre. Por isso, meu trabalho vai muito além da simples organização logística.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Busco compreender profundamente a essência de cada cliente, seus sonhos, expectativas e estilo pessoal. Só assim posso traduzir esses elementos em um evento que seja verdadeiramente autêntico e memorável.
              </p>
              <p className="text-lg text-gray-700">
                Meu compromisso é proporcionar tranquilidade total durante todo o processo, para que você possa aproveitar cada momento sem preocupações. Cuido de cada detalhe com a precisão de quem ama o que faz.
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-center mb-8">Conquistas e Experiência</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl font-bold text-[#005303] mb-2">500+</div>
                <p className="text-gray-600">Eventos Realizados</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#005303] mb-2">12+</div>
                <p className="text-gray-600">Anos de Experiência</p>
              </div>
              <div>
                <div className="text-5xl font-bold text-[#005303] mb-2">100%</div>
                <p className="text-gray-600">Clientes Satisfeitos</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#cbe7fe]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">Vamos Trabalhar Juntos?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Estou pronta para ajudar a criar o evento dos seus sonhos
          </p>
          <Link href="/contato">
            <Button size="lg" className="text-lg px-8 py-6 bg-gray-900 text-white hover:bg-gray-800">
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