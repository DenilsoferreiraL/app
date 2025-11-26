import { Inter, Cormorant_Garamond } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({ 
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://isabellamartins.com.br'),
  title: {
    default: 'Isabella Martins - Cerimonialista Premium | Organização de Casamentos e Eventos',
    template: '%s | Isabella Martins Cerimonialista'
  },
  description: 'Cerimonialista especializada em organização de casamentos e eventos sociais. Transformo momentos especiais em memórias inesquecíveis com elegância, precisão e sensibilidade. Wedding planner premium com anos de experiência.',
  keywords: [
    'cerimonialista',
    'organização de eventos',
    'casamentos',
    'eventos corporativos',
    'wedding planner',
    'cerimonialista premium',
    'organização de casamentos',
    'eventos sociais',
    'planejamento de eventos',
    'coordenação de eventos',
    'cerimonialista profissional',
    'organização de festas',
    'eventos elegantes',
    'casamento dos sonhos'
  ],
  authors: [{ name: 'Isabella Martins' }],
  creator: 'Isabella Martins',
  publisher: 'Isabella Martins',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://isabellamartins.com.br',
    siteName: 'Isabella Martins Cerimonialista',
    title: 'Isabella Martins - Cerimonialista Premium | Organização de Casamentos e Eventos',
    description: 'Cerimonialista especializada em organização de casamentos e eventos sociais. Transformo momentos especiais em memórias inesquecíveis com elegância, precisão e sensibilidade.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1640439505734-3851b53e5035',
        width: 1200,
        height: 630,
        alt: 'Isabella Martins - Cerimonialista Premium',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isabella Martins - Cerimonialista Premium',
    description: 'Organização impecável de casamentos e eventos sociais. Transformo momentos especiais em memórias inesquecíveis.',
    images: ['https://images.unsplash.com/photo-1640439505734-3851b53e5035'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://isabellamartins.com.br',
  },
  category: 'Eventos e Cerimonial',
}

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Isabella Martins - Cerimonialista Premium',
    description: 'Cerimonialista especializada em organização de casamentos e eventos sociais',
    url: 'https://isabellamartins.com.br',
    telephone: '+5563992922509',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'BR',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Brasil',
    },
    serviceType: [
      'Organização de Casamentos',
      'Organização de Eventos Sociais',
      'Organização de Eventos Corporativos',
      'Wedding Planning',
      'Coordenação de Eventos',
    ],
    provider: {
      '@type': 'Person',
      name: 'Isabella Martins',
      jobTitle: 'Cerimonialista',
    },
  }

  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} ${cormorant.variable} font-sans antialiased`}>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  )
}