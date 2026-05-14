'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import Image from 'next/image'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const SOLUTIONS = [
  {
    tag: 'Famílias',
    title: 'Controle financeiro para toda a família',
    desc: 'Um app compartilhado onde todos têm visibilidade sobre receitas, gastos e metas. Nada mais de planilhas ou chutes.',
    items: [
      'Dashboard com saldo em tempo real',
      'Lançamentos de despesas e receitas',
      'Chat familiar com notificações automáticas',
      'Metas financeiras individuais e coletivas',
      'Disponível em iOS, Android e Web',
    ],
    img: '/pactumapp2.png',
    cta: 'Criar conta grátis',
    href: '#',
  },
  {
    tag: 'Investidores',
    title: 'Portfólio completo com métricas reais',
    desc: 'P&L, NAV, IRR e TWR calculados em tempo real. Cotações ao vivo integradas. Tudo que você precisa para acompanhar seus investimentos.',
    items: [
      'P&L, NAV, IRR e TWR por carteira',
      'Cotações ao vivo',
      'Histórico de rentabilidade',
      'Consolidação de múltiplas carteiras',
      'Relatórios exportáveis',
    ],
    img: '/pactumapp3.png',
    cta: 'Ver funcionalidades',
    href: '/produtos',
    reverse: true,
  },
  {
    tag: 'Desenvolvedores & Empresas',
    title: 'API financeira pronta para integrar',
    desc: 'Uma API REST completa que expõe toda a lógica do Pactum. Integre gestão financeira nos seus produtos sem construir do zero.',
    items: [
      'Autenticação JWT stateless',
      'Multi-tenant com dados isolados',
      'Rate limiting automático',
      'Sidekiq + Redis para jobs assíncronos',
      'Documentação completa com exemplos',
    ],
    img: '/pactumapp4.png',
    cta: 'Ver documentação',
    href: '/developers',
  },
]

export default function SolucoesPage() {
  return (
    <main className="bg-[#FDFCF8] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-3xl">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Soluções</p>
            <h1 className="text-5xl lg:text-7xl font-black text-[#1A1816] tracking-tight leading-tight mb-6">
              Para cada perfil,<br />uma solução real
            </h1>
            <p className="text-[#6B6257] text-xl leading-relaxed">
              O Pactum foi projetado para funcionar em três contextos distintos — mas com uma infraestrutura unificada.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col gap-28">
          {SOLUTIONS.map((s, i) => (
            <motion.div
              key={s.tag}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: 0.1 }}
              className={`grid lg:grid-cols-2 gap-16 items-center ${s.reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <div>
                <span className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4 block">{s.tag}</span>
                <h2 className="text-3xl lg:text-4xl font-black text-[#1A1816] tracking-tight leading-snug mb-5">
                  {s.title}
                </h2>
                <p className="text-[#6B6257] text-lg leading-relaxed mb-8">{s.desc}</p>
                <ul className="flex flex-col gap-3 mb-10">
                  {s.items.map(it => (
                    <li key={it} className="flex items-center gap-3 text-[#6B6257] text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B5882E] flex-shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
                <motion.a
                  href={s.href}
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold px-7 py-4 rounded-xl text-sm transition-colors"
                >
                  {s.cta}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.a>
              </div>

              <motion.div
                whileHover={{ scale: 1.02, y: -6 }}
                transition={{ duration: 0.4 }}
                className="relative h-[480px] rounded-3xl overflow-hidden border border-[#D4CCBA]"
              >
                <Image src={s.img} alt={s.title} fill className="object-cover object-top" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(181,136,46,0.05) 0%, transparent 60%)' }} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}
