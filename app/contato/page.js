'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Phone, Mail, MapPin, Clock, Menu, X, CheckCircle2 } from 'lucide-react'

export default function ContatoPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER

  const handleSubmit = (e) => {
    e.preventDefault()
    // Create WhatsApp message
    const message = `Olá! Gostaria de solicitar um atendimento.

Nome: ${formData.name}
Email: ${formData.email}
Telefone: ${formData.phone}
Tipo de Evento: ${formData.eventType}
Data Prevista: ${formData.eventDate}

Mensagem:
${formData.message}`
    
    const whatsappLink = `https://wa.me/${whatsappNumber?.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
    window.open(whatsappLink, '_blank')
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        eventDate: '',
        message: '',
      })
      setIsSubmitted(false)
    }, 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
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
              <Link href="/contato" className="block font-semibold" onClick={() => setIsOpen(false)}>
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
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Entre em Contato</h1>
            <div className="w-20 h-1 bg-[#cbe7fe] mx-auto mb-8" />
            <p className="text-xl text-gray-700">
              Vamos conversar sobre o evento dos seus sonhos. Estou aqui para ajudar!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Solicite um Atendimento</h2>
              <p className="text-gray-600 mb-8">
                Preencha o formulário abaixo e entrarei em contato o mais breve possível.
              </p>
              
              {isSubmitted ? (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-8 text-center">
                    <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-green-900 mb-2">Mensagem Enviada!</h3>
                    <p className="text-green-700">
                      Você será redirecionado para o WhatsApp. Aguardo seu contato!
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nome Completo *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Seu nome"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      E-mail *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Telefone/WhatsApp *
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="(00) 00000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="eventType" className="block text-sm font-medium mb-2">
                      Tipo de Evento *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Selecione o tipo</option>
                      <option value="Casamento">Casamento</option>
                      <option value="Evento Social">Evento Social</option>
                      <option value="Evento Corporativo">Evento Corporativo</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="eventDate" className="block text-sm font-medium mb-2">
                      Data Prevista do Evento
                    </label>
                    <Input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Mensagem *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Conte-me mais sobre seu evento..."
                      rows={5}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0] py-6">
                    Enviar Mensagem
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6">Informações de Contato</h2>
              <p className="text-gray-600 mb-8">
                Você também pode entrar em contato diretamente pelos canais abaixo.
              </p>
              
              <div className="space-y-6 mb-8">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#cbe7fe] rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">WhatsApp</h3>
                        <p className="text-gray-600 mb-2">{whatsappNumber}</p>
                        <Link
                          href={`https://wa.me/${whatsappNumber?.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button size="sm" className="bg-[#cbe7fe] text-gray-900 hover:bg-[#b5d8f0]">
                            Iniciar Conversa
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#cbe7fe] rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">E-mail</h3>
                        <p className="text-gray-600">contato@isabellamartins.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#cbe7fe] rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Localização</h3>
                        <p className="text-gray-600">Atendimento em todo o Brasil</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-[#cbe7fe] rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-gray-900" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">Horário de Atendimento</h3>
                        <p className="text-gray-600">Segunda a Sexta: 9h - 18h</p>
                        <p className="text-gray-600">Sábado: 9h - 13h</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick WhatsApp Button */}
              <div className="bg-[#cbe7fe]/20 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Preferência de Contato</h3>
                <p className="text-gray-600 mb-4">
                  Para um atendimento mais rápido, recomendo o contato via WhatsApp. Respondo em até 24 horas!
                </p>
                <Link
                  href={`https://wa.me/${whatsappNumber?.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full bg-gray-900 text-white hover:bg-gray-800">
                    Falar no WhatsApp Agora
                  </Button>
                </Link>
              </div>
            </div>
          </div>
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