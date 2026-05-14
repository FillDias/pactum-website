import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const font = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['300', '400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Pactum — Gestão financeira para toda a família',
  description: 'Controle gastos, receitas, investimentos e metas com toda a família num só painel. App para iOS, Android e Web + API REST para desenvolvedores.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={font.variable}>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}
