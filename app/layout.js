import { Inter, Cormorant_Garamond } from 'next/font/google'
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
  title: 'Isabella Martins - Cerimonialista Premium',
  description: 'Organização impecável de casamentos e eventos sociais. Transformo momentos especiais em memórias inesquecíveis com elegância, precisão e sensibilidade.',
  keywords: 'cerimonialista, organização de eventos, casamentos, eventos corporativos, wedding planner',
  openGraph: {
    title: 'Isabella Martins - Cerimonialista Premium',
    description: 'Organização impecável de casamentos e eventos sociais',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} ${cormorant.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}