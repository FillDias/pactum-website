'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '@/components/molecules/SectionHeader'
import PhoneMockup from '@/components/molecules/PhoneMockup'

interface ShowcaseItem {
  tag:     string
  title:   string
  desc:    string
  items:   string[]
  img:     string
  imgAlt:  string
  reverse: boolean
}

const ITEMS: ShowcaseItem[] = [
  {
    tag:     'Dashboard',
    title:   'Visão familiar completa em tempo real',
    desc:    'Saldo do mês, últimos lançamentos, alertas de vencimento e feed da família — tudo numa tela. Alterne entre visão individual e visão familiar com um toque.',
    items:   ['Saldo individual e familiar', 'Feed de lançamentos ao vivo', 'Alertas de vencimento', 'Notificações automáticas'],
    img:     '/pactumapp2.png',
    imgAlt:  'Dashboard familiar Pactum',
    reverse: false,
  },
  {
    tag:     'Lançamentos',
    title:   'Controle de gastos e receitas sem complicação',
    desc:    'Registre despesas e receitas com categorias, vencimento e recorrência. Cada lançamento pode ser privado ou compartilhado com toda a família.',
    items:   ['Categorias personalizadas', 'Recorrência mensal', 'Controle de vencimentos', 'Visibilidade por membro'],
    img:     '/pactumapp3.png',
    imgAlt:  'Tela de lançamentos Pactum',
    reverse: true,
  },
  {
    tag:     'Investimentos',
    title:   'Portfólio com cotações ao vivo',
    desc:    'Acompanhe ações, FIIs, ETFs, renda fixa e criptomoedas com cotações em tempo real via BRAPI. Métricas de P&L, NAV, IRR e TWR para quem leva a sério.',
    items:   ['Cotações ao vivo via BRAPI', 'P&L, NAV, IRR, TWR', 'Múltiplos portfólios', 'Renda fixa e variável'],
    img:     '/pactumapp4.png',
    imgAlt:  'Portfólio de investimentos Pactum',
    reverse: false,
  },
]

export default function AppShowcase() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    let killed = false

    import('gsap').then(async ({ gsap }) => {
      if (killed || !root.current) return
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const header = root.current.querySelector('.showcase-header')
      const rows   = root.current.querySelectorAll('.showcase-row')

      if (header) {
        gsap.set(header, { opacity: 0, y: 40 })
        gsap.to(header, {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: header, start: 'top 85%' },
        })
      }

      rows.forEach(row => {
        const text  = row.querySelector('.showcase-text')
        const phone = row.querySelector('.showcase-phone')
        const isReverse = row.classList.contains('showcase-reverse')

        if (text)  gsap.set(text,  { opacity: 0, x: isReverse ? 40 : -40 })
        if (phone) gsap.set(phone, { opacity: 0, x: isReverse ? -40 : 40 })

        if (text) gsap.to(text, {
          opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: row, start: 'top 78%' },
        })
        if (phone) gsap.to(phone, {
          opacity: 1, x: 0, duration: 0.9, ease: 'power2.out',
          scrollTrigger: { trigger: row, start: 'top 78%' },
        })
      })
    })

    return () => { killed = true }
  }, [])

  return (
    <section ref={root} className="bg-[#F5F0E8] py-32">
      <div className="max-w-[1200px] mx-auto px-6">

        <SectionHeader
          tag="O Aplicativo"
          title="Tudo que a família precisa, num só lugar"
          subtitle="Do saldo do mês até o portfólio de investimentos — visão completa, compartilhada em tempo real com quem importa."
          className="showcase-header max-w-xl mb-24"
        />

        <div className="flex flex-col gap-32">
          {ITEMS.map(item => (
            <div
              key={item.tag}
              className={`showcase-row grid lg:grid-cols-2 gap-16 items-center ${item.reverse ? 'showcase-reverse lg:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Texto */}
              <div className="showcase-text">
                <span className="text-xs text-[#B5882E] font-semibold tracking-[3px] uppercase mb-4 block">{item.tag}</span>
                <h3 className="text-3xl lg:text-4xl font-black text-[#1A1816] tracking-tight leading-tight mb-5">
                  {item.title}
                </h3>
                <p className="text-[#6B6257] text-base leading-relaxed mb-8">{item.desc}</p>
                <ul className="flex flex-col gap-3">
                  {item.items.map(it => (
                    <li key={it} className="flex items-center gap-3 text-[#6B6257] text-sm">
                      <span className="w-5 h-5 rounded-full bg-[#B5882E]/15 border border-[#B5882E]/30 flex items-center justify-center flex-shrink-0">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M2 5l2.5 2.5L8 3" stroke="#B5882E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Imagem */}
              <div className="showcase-phone flex justify-center">
                <PhoneMockup src={item.img} alt={item.imgAlt} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
