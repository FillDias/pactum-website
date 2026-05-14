'use client'
import { useEffect, useRef } from 'react'

const FEATURES = [
  { icon: '🏠', title: 'Dashboard familiar',        desc: 'Saldo, lançamentos e alertas num feed compartilhado em tempo real.' },
  { icon: '💸', title: 'Lançamentos e receitas',    desc: 'Despesas e receitas com categorias, vencimento e recorrência.' },
  { icon: '📈', title: 'Portfólio de investimentos', desc: 'Cotações ao vivo. P&L, NAV, IRR e TWR para cada carteira.' },
  { icon: '🎯', title: 'Metas financeiras',          desc: 'Metas individuais ou familiares com prazo e progresso visível.' },
  { icon: '💬', title: 'Chat da família',            desc: 'Mensagens e notificações automáticas de cada gasto registrado.' },
  { icon: '📊', title: 'Relatórios detalhados',      desc: 'Gráficos de despesas × receitas por categoria e mês.' },
]

export default function Features() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    let killed = false

    import('gsap').then(async ({ gsap }) => {
      if (killed) return
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const header = root.current?.querySelector('.features-header')
      const cards  = root.current?.querySelectorAll('.feature-card')
      if (!header || !cards) return

      gsap.set(header, { opacity: 0, y: 40 })
      gsap.set(cards,  { opacity: 0, y: 50 })

      gsap.to(header, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 85%' },
      })

      gsap.to(cards, {
        opacity: 1, y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: { amount: 0.5, from: 'start' },
        scrollTrigger: { trigger: root.current, start: 'top 80%' },
      })
    })

    return () => { killed = true }
  }, [])

  return (
    <section ref={root} className="bg-[#F5F0E8] border-t border-[#E8E1D4] py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="features-header text-center mb-16">
          <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Funcionalidades</p>
          <h2 className="text-4xl lg:text-5xl font-black text-[#1A1816] tracking-tight mb-5">
            Cada detalhe importa
          </h2>
          <p className="text-[#6B6257] text-lg max-w-lg mx-auto leading-relaxed">
            Seis módulos integrados que trabalham juntos para dar à sua família uma visão financeira completa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E1D4]">
          {FEATURES.map(f => (
            <div
              key={f.title}
              className="feature-card bg-[#F5F0E8] p-8 group cursor-default transition-colors hover:bg-[rgba(181,136,46,0.04)]"
            >
              <span className="text-3xl mb-5 block">{f.icon}</span>
              <h3 className="text-[#1A1816] font-bold text-lg mb-3 group-hover:text-[#B5882E] transition-colors">
                {f.title}
              </h3>
              <p className="text-[#6B6257] text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
