'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog'
import { Menu, X, Calendar, Heart, Users, Sparkles, CheckCircle2, Star } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

const whatsappNumber = '+5563992922509'

const services = [
  {
    title: 'Cerimonial Completo',
    description: 'Planejamento integral do seu evento, desde a concepção até a execução final, garantindo cada detalhe pensado com carinho e precisão.',
    icon: Heart,
  },
  {
    title: 'Assessoria do Dia',
    description: 'Coordenação completa no dia do evento, permitindo que você aproveite cada momento enquanto cuido de toda a logística e timing.',
    icon: CheckCircle2,
  },
  {
    title: 'Planejamento Estratégico',
    description: 'Desenvolvimento de cronograma detalhado, gestão de orçamento e alinhamento de expectativas para um evento memorável.',
    icon: Calendar,
  },
  {
    title: 'Curadoria de Fornecedores',
    description: 'Seleção criteriosa dos melhores profissionais do mercado, alinhados ao estilo e orçamento do seu evento.',
    icon: Users,
  },
  {
    title: 'Gestão de Cronograma',
    description: 'Organização minuciosa de todas as etapas, ensaios e prazos, garantindo tranquilidade em todo o processo.',
    icon: Sparkles,
  },
  {
    title: 'Coordenação Total',
    description: 'Gerenciamento completo de fornecedores, equipe e logística, assegurando que tudo flua perfeitamente.',
    icon: Star,
  },
]

const timeline = [
  {
    title: 'Reunião Inicial',
    description: 'Conhecemos suas expectativas, sonhos e estilo. Entendemos a essência do evento que você deseja criar.',
  },
  {
    title: 'Definição de Estilo',
    description: 'Desenvolvemos um conceito único e personalizado, alinhado à sua personalidade e ao propósito do evento.',
  },
  {
    title: 'Planejamento Completo',
    description: 'Criamos um cronograma detalhado, orçamento estratégico e checklist completo para cada etapa.',
  },
  {
    title: 'Curadoria de Fornecedores',
    description: 'Selecionamos e coordenamos os melhores profissionais do mercado para compor sua equipe dos sonhos.',
  },
  {
    title: 'Ensaios e Checagens',
    description: 'Realizamos ensaios, validações e ajustes finais para garantir que tudo esteja perfeito.',
  },
  {
    title: 'Execução Impecável',
    description: 'No dia do evento, coordeno cada detalhe para que você apenas aproveite e celebre.',
  },
]

const portfolio = [
  {
    id: 1,
    title: 'Casamento Clássico Elegante',
    type: 'Casamento',
    guests: '200 convidados',
    description: 'Cerimônia sofisticada com decoração atemporal, tons neutros e muita elegância. Um dia memorável repleto de emoção e refinamento.',
    image: 'https://images.unsplash.com/photo-1640439505734-3851b53e5035',
  },
  {
    id: 2,
    title: 'Preparação da Noiva',
    type: 'Casamento',
    guests: 'Cerimônia íntima',
    description: 'Momento especial da preparação da noiva, com decoração floral delicada e ambiente acolhedor.',
    image: 'https://images.unsplash.com/photo-1649728548818-869335dc42ef',
  },
  {
    id: 3,
    title: 'Romance ao Entardecer',
    type: 'Casamento',
    guests: '150 convidados',
    description: 'Celebração romântica ao pôr do sol, com atmosfera intimista e decoração minimalista elegante.',
    image: 'https://images.unsplash.com/photo-1537274385128-70bd700a529c',
  },
  {
    id: 4,
    title: 'Decoração Premium',
    type: 'Evento Social',
    guests: '100 convidados',
    description: 'Mesa decorada com arranjos florais sofisticados em tons clássicos, ideal para celebrações refinadas.',
    image: 'https://images.unsplash.com/photo-1579890122495-1a19192951d9',
  },
  {
    id: 5,
    title: 'Evento Corporativo',
    type: 'Corporativo',
    guests: '80 convidados',
    description: 'Evento empresarial com ambientação elegante e moderna, transmitindo profissionalismo e sofisticação.',
    image: 'https://images.unsplash.com/photo-1632924154985-1a10fa02f6fe',
  },
  {
    id: 6,
    title: 'Grande Celebração',
    type: 'Casamento',
    guests: '300 convidados',
    description: 'Casamento grandioso com coordenação impecável de todos os detalhes e cerimônia emocionante.',
    image: 'https://images.unsplash.com/photo-1707193393405-f40dab461fbe',
  },
]

const testimonials = [
  {
    name: 'Carolina & Rafael',
    event: 'Casamento',
    text: 'Isabella transformou nosso casamento em um sonho realizado. Cada detalhe foi pensado com tanto carinho e profissionalismo que pudemos aproveitar cada segundo do nosso dia especial sem nenhuma preocupação. Simplesmente perfeito!',
    rating: 5,
  },
  {
    name: 'Mariana Silva',
    event: 'Evento Corporativo',
    text: 'Contratamos Isabella para organizar nosso evento de lançamento e o resultado superou todas as expectativas. Sua organização impecável e atenção aos detalhes fizeram toda a diferença. Altamente recomendada!',
    rating: 5,
  },
  {
    name: 'Juliana & Pedro',
    event: 'Casamento',
    text: 'Não temos palavras para agradecer o trabalho excepcional da Isabella. Ela entendeu perfeitamente nossa visão e trouxe à vida um casamento ainda mais lindo do que imaginávamos. Sua dedicação e cuidado com cada detalhe fizeram toda a diferença.',
    rating: 5,
  },
]

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-serif font-bold text-gray-900">
            Isabella Martins
          </Link>

          {/* Desktop Navigation */}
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

          {/* Mobile Navigation Toggle */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/"
              className="block text-gray-700 hover:text-gray-900"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/sobre"
              className="block text-gray-700 hover:text-gray-900"
              onClick={() => setIsOpen(false)}
            >
              Sobre
            </Link>
            <Link
              href="/servicos"
              className="block text-gray-700 hover:text-gray-900"
              onClick={() => setIsOpen(false)}
            >
              Serviços
            </Link>
            <Link
              href="/portfolio"
              className="block text-gray-700 hover:text-gray-900"
              onClick={() => setIsOpen(false)}
            >
              Portfólio
            </Link>
            <Link
              href="/contato"
              className="block"
              onClick={() => setIsOpen(false)}
            >
              <Button className="w-full bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">
                Contato
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

function Footer() {
  return (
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
              <li>
                <Link href="/sobre" className="text-gray-600 hover:text-gray-900">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="text-gray-600 hover:text-gray-900">
                  Serviços
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-gray-600 hover:text-gray-900">
                  Portfólio
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-600 hover:text-gray-900">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contato</h4>
            <p className="text-gray-600 mb-2">WhatsApp: {whatsappNumber}</p>
            <Link
              href={`https://wa.me/${whatsappNumber?.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="mt-2 bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">
                Fale Comigo
              </Button>
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} Isabella Martins Cerimonial. Todos os direitos reservados.</p>
          <Link href="/privacidade" className="hover:text-gray-900 ml-2">
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [scrollY, setScrollY] = useState(0)
  const [loadedImages, setLoadedImages] = useState(new Set())
  const heroRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleImageLoad = (id) => {
    setLoadedImages(prev => new Set([...prev, id]))
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section com Parallax */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 parallax-bg"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        >
          {!loadedImages.has('hero') && (
            <div className="absolute inset-0 bg-gray-200 animate-pulse">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300"></div>
            </div>
          )}
          <Image
            src="https://images.unsplash.com/photo-1640439505734-3851b53e5035"
            alt="Casamento elegante - Isabella Martins Cerimonialista"
            fill
            sizes="100vw"
            className={`object-cover scale-110 transition-opacity duration-500 ${
              loadedImages.has('hero') ? 'opacity-100' : 'opacity-0'
            }`}
            priority
            onLoad={() => handleImageLoad('hero')}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-fadeInUp">
            Transformando Momentos em Memórias Inesquecíveis
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 animate-fadeInUp animate-delay-200">
            Organização impecável, tranquilidade absoluta e experiência premium para o seu evento dos sonhos
          </p>
          <div className="animate-fadeInUp animate-delay-400">
            <Link href="/contato">
              <Button size="lg" className="luxury-button text-lg px-8 py-6 bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0] shadow-xl hover:shadow-2xl">
                Solicitar Atendimento
              </Button>
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Sobre Isabella Martins</h2>
              <div className="elegant-divider w-32 mx-auto mb-8" />
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Com anos de experiência na organização de eventos sofisticados, dedico-me a transformar sonhos em realidade através de uma organização impecável e atenção aos mínimos detalhes.
              </p>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Cada evento é único e merece ser tratado com sensibilidade, precisão e um olhar refinado que traduz sua essência em cada elemento da celebração.
              </p>
              <Link href="/sobre">
                <Button variant="outline" size="lg" className="luxury-button hover:border-[#cbe7fe] hover:text-[#005303] transition-all">
                  Conheça Minha História
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Serviços</h2>
              <div className="elegant-divider w-32 mx-auto mb-6" />
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Soluções completas e personalizadas para o seu evento perfeito
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <ScrollReveal key={index} delay={index * 100}>
                  <Card className="luxury-card border-0 shadow-md hover:shadow-2xl transition-all duration-500 h-full bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#cbe7fe] to-[#b5d8f0] rounded-full flex items-center justify-center mb-6 shadow-lg">
                        <Icon className="w-8 h-8 text-gray-900" />
                      </div>
                      <h3 className="text-xl font-serif font-semibold mb-3">{service.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{service.description}</p>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              )
            })}
          </div>
          <ScrollReveal delay={600}>
            <div className="text-center mt-12">
              <Link href="/servicos">
                <Button size="lg" className="luxury-button bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0] shadow-lg hover:shadow-xl px-8 py-6">
                  Ver Todos os Serviços
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-6">Como Trabalhamos</h2>
            <div className="w-20 h-1 bg-[#cbe7fe] mx-auto mb-4" />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Um processo estruturado e cuidadoso para garantir a perfeição do seu evento
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            {timeline.map((step, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-[#cbe7fe] flex items-center justify-center font-bold text-gray-900">
                    {index + 1}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-gray-200 mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Portfólio</h2>
              <div className="elegant-divider w-32 mx-auto mb-6" />
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Alguns dos eventos que tive o privilégio de organizar
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {portfolio.slice(0, 6).map((item, index) => {
              const isLoaded = loadedImages.has(item.id)
              return (
                <ScrollReveal key={item.id} delay={index * 100}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="image-zoom relative group cursor-pointer overflow-hidden rounded-xl aspect-square shadow-lg hover:shadow-2xl transition-all duration-500">
                        {/* Skeleton Loading */}
                        {!isLoaded && (
                          <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-xl">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300"></div>
                          </div>
                        )}
                        <Image
                          src={item.image}
                          alt={`${item.title} - ${item.type} organizado por Isabella Martins`}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className={`object-cover transition-all duration-500 ${
                            isLoaded ? 'opacity-100' : 'opacity-0'
                          }`}
                          loading="lazy"
                          onLoad={() => handleImageLoad(item.id)}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <div className="absolute bottom-0 left-0 right-0 p-8 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <h3 className="text-2xl font-serif font-bold mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-200 tracking-wide">{item.type}</p>
                          </div>
                        </div>
                        <div className="absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="relative aspect-square">
                          <Image
                            src={item.image}
                            alt={`${item.title} - Detalhes do evento`}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover rounded-lg"
                            priority
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <h3 className="text-2xl font-serif font-bold mb-2">{item.title}</h3>
                          <p className="text-gray-600 mb-4">
                            {item.type} • {item.guests}
                          </p>
                          <p className="text-gray-700">{item.description}</p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </ScrollReveal>
              )
            })}
          </div>
          <ScrollReveal delay={600}>
            <div className="text-center mt-12">
              <Link href="/portfolio">
                <Button size="lg" variant="outline" className="luxury-button hover:border-[#cbe7fe] hover:bg-[#cbe7fe] hover:text-gray-900 transition-all">
                  Ver Portfólio Completo
                </Button>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Depoimentos</h2>
              <div className="elegant-divider w-32 mx-auto mb-6" />
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                O que dizem sobre nosso trabalho
              </p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={index} delay={index * 150}>
                <Card className="luxury-card border-0 shadow-md hover:shadow-xl transition-all duration-500 h-full bg-gradient-to-br from-white to-gray-50">
                  <CardContent className="p-8">
                    <div className="flex mb-6 justify-center">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#d4af37] text-[#d4af37] animate-pulse" style={{ animationDelay: `${i * 0.1}s` }} />
                      ))}
                    </div>
                    <p className="text-gray-700 mb-6 italic leading-relaxed text-center">"{testimonial.text}"</p>
                    <div className="border-t border-gray-200 pt-6 text-center">
                      <p className="font-serif font-semibold text-lg">{testimonial.name}</p>
                      <p className="text-sm text-gray-600 mt-1">{testimonial.event}</p>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-[#cbe7fe] via-[#b5d8f0] to-[#cbe7fe] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Vamos Criar Algo Especial Juntos?</h2>
            <div className="elegant-divider w-32 mx-auto mb-8" />
            <p className="text-xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
              Entre em contato e vamos conversar sobre o evento dos seus sonhos
            </p>
            <Link href="/contato">
              <Button size="lg" className="luxury-button text-lg px-10 py-7 bg-gray-900 text-white hover:bg-gray-800 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300">
                Solicitar Atendimento
              </Button>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}