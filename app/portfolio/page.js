'use client'

import { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Menu, X } from 'lucide-react'

const portfolio = [
  {
    id: 1,
    title: 'Casamento Clássico Elegante',
    type: 'Casamento',
    guests: '200 convidados',
    description: 'Cerimônia sofisticada com decoração atemporal, tons neutros e muita elegância. Um dia memorável repleto de emoção e refinamento. A celebração contou com música ao vivo, jantar servido à mesa e decoração floral exuberante.',
    image: 'https://images.unsplash.com/photo-1640439505734-3851b53e5035',
    category: 'casamento',
  },
  {
    id: 2,
    title: 'Preparação da Noiva',
    type: 'Casamento',
    guests: 'Cerimônia íntima',
    description: 'Momento especial da preparação da noiva, com decoração floral delicada e ambiente acolhedor. Coordenação de todos os detalhes para que o momento fosse perfeito e tranquilo.',
    image: 'https://images.unsplash.com/photo-1649728548818-869335dc42ef',
    category: 'casamento',
  },
  {
    id: 3,
    title: 'Romance ao Entardecer',
    type: 'Casamento',
    guests: '150 convidados',
    description: 'Celebração romântica ao pôr do sol, com atmosfera intimista e decoração minimalista elegante. Cerimônia ao ar livre seguida de recepção sofisticada com iluminação especial.',
    image: 'https://images.unsplash.com/photo-1537274385128-70bd700a529c',
    category: 'casamento',
  },
  {
    id: 4,
    title: 'Decoração Premium',
    type: 'Evento Social',
    guests: '100 convidados',
    description: 'Mesa decorada com arranjos florais sofisticados em tons clássicos, ideal para celebrações refinadas. Evento de aniversário com tema elegante e atenção meticulosa aos detalhes.',
    image: 'https://images.unsplash.com/photo-1579890122495-1a19192951d9',
    category: 'social',
  },
  {
    id: 5,
    title: 'Evento Corporativo',
    type: 'Corporativo',
    guests: '80 convidados',
    description: 'Evento empresarial com ambientação elegante e moderna, transmitindo profissionalismo e sofisticação. Lançamento de produto com coquetel e networking.',
    image: 'https://images.unsplash.com/photo-1632924154985-1a10fa02f6fe',
    category: 'corporativo',
  },
  {
    id: 6,
    title: 'Grande Celebração',
    type: 'Casamento',
    guests: '300 convidados',
    description: 'Casamento grandioso com coordenação impecável de todos os detalhes e cerimônia emocionante. Evento completo com cerimônia religiosa, recepção e festa que durou até o amanhecer.',
    image: 'https://images.unsplash.com/photo-1707193393405-f40dab461fbe',
    category: 'casamento',
  },
]

export default function PortfolioPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [filter, setFilter] = useState('all')
  const [loadedImages, setLoadedImages] = useState(new Set())
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  // Otimização: useMemo para evitar recálculos desnecessários
  const filteredPortfolio = useMemo(() => {
    return filter === 'all' 
      ? portfolio 
      : portfolio.filter(item => item.category === filter)
  }, [filter])

  const handleImageLoad = (id) => {
    setLoadedImages(prev => new Set([...prev, id]))
  }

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
              <Link href="/portfolio" className="text-gray-900 font-semibold">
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
              <Link href="/portfolio" className="block font-semibold" onClick={() => setIsOpen(false)}>Portfólio</Link>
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
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Portfólio</h1>
            <div className="w-20 h-1 bg-[#cbe7fe] mx-auto mb-8" />
            <p className="text-xl text-gray-700">
              Alguns dos eventos que tive o privilégio de organizar e coordenar
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              onClick={() => setFilter('all')}
              className={filter === 'all' ? 'bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]' : ''}
            >
              Todos
            </Button>
            <Button
              variant={filter === 'casamento' ? 'default' : 'outline'}
              onClick={() => setFilter('casamento')}
              className={filter === 'casamento' ? 'bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]' : ''}
            >
              Casamentos
            </Button>
            <Button
              variant={filter === 'social' ? 'default' : 'outline'}
              onClick={() => setFilter('social')}
              className={filter === 'social' ? 'bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]' : ''}
            >
              Eventos Sociais
            </Button>
            <Button
              variant={filter === 'corporativo' ? 'default' : 'outline'}
              onClick={() => setFilter('corporativo')}
              className={filter === 'corporativo' ? 'bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]' : ''}
            >
              Corporativos
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {filteredPortfolio.map((item) => {
              const isLoaded = loadedImages.has(item.id)
              return (
                <div
                  key={item.id}
                  className="group cursor-pointer"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="relative aspect-square overflow-hidden rounded-lg mb-4">
                    {/* Skeleton Loading */}
                    {!isLoaded && (
                      <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-lg">
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-300 via-gray-200 to-gray-300"></div>
                      </div>
                    )}
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className={`object-cover transition-all duration-500 group-hover:scale-110 ${
                        isLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoad={() => handleImageLoad(item.id)}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-xl font-serif font-bold mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-200">{item.type}</p>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.type} • {item.guests}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedItem && (
        <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-square">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover rounded-lg"
                  priority
                />
              </div>
              <div className="flex flex-col justify-center">
                <h2 className="text-3xl font-serif font-bold mb-4">{selectedItem.title}</h2>
                <div className="flex items-center gap-4 mb-6 text-gray-600">
                  <span className="font-semibold">{selectedItem.type}</span>
                  <span>•</span>
                  <span>{selectedItem.guests}</span>
                </div>
                <p className="text-gray-700 mb-8 leading-relaxed">{selectedItem.description}</p>
                <Link href="/contato">
                  <Button className="bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">
                    Quero um Evento Assim
                  </Button>
                </Link>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* CTA */}
      <section className="py-20 bg-[#cbe7fe]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">Pronto para Criar Seu Evento?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Vamos conversar sobre como transformar sua visão em realidade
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