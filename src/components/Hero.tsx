'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion } from 'framer-motion'

const HeroMesh = dynamic(() => import('./HeroMesh'), { ssr: false })

const PALAVRAS = ['famílias', 'investidores', 'desenvolvedores', 'você']

export default function Hero() {
  const [idx, setIdx] = useState(0)
  const root = useRef<HTMLElement>(null)

  /* Troca de palavra */
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % PALAVRAS.length), 2800)
    return () => clearInterval(t)
  }, [])

  /* GSAP entrance — carregado dinamicamente pra evitar SSR */
  useEffect(() => {
    let killed = false

    import('gsap').then(({ gsap }) => {
      if (killed || !root.current) return

      /* Estado inicial via inline style (não briga com Tailwind) */
      gsap.set('.hero-badge',  { opacity: 0, y: 24 })
      gsap.set('.hero-line-1 .line-inner', { y: '110%' })
      gsap.set('.hero-word',   { opacity: 0, visibility: 'visible' })
      gsap.set('.hero-sub',    { opacity: 0, y: 18 })
      gsap.set('.hero-ctas',   { opacity: 0, y: 14 })
      gsap.set('.hero-tags',   { opacity: 0 })
      gsap.set('.hero-phone',  { opacity: 0, x: 60 })
      gsap.set('.hero-card-1', { opacity: 0, x: -28 })
      gsap.set('.hero-card-2', { opacity: 0, x: 28 })

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to('.hero-badge',  { opacity: 1, y: 0, duration: 0.7 })
        .to('.hero-line-1 .line-inner', { y: '0%', duration: 0.9, ease: 'power4.out' }, '-=0.35')
        .to('.hero-word',   { opacity: 1, duration: 0.5 }, '-=0.4')
        .to('.hero-sub',    { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
        .to('.hero-ctas',   { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
        .to('.hero-tags',   { opacity: 1, duration: 0.5 }, '-=0.2')
        .to('.hero-phone',  { opacity: 1, x: 0, duration: 1.1, ease: 'power2.out' }, '-=1.1')
        .to('.hero-card-1', { opacity: 1, x: 0, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.4')
        .to('.hero-card-2', { opacity: 1, x: 0, duration: 0.7, ease: 'back.out(1.4)' }, '-=0.5')
    })

    return () => { killed = true }
  }, [])

  return (
    <section ref={root} className="relative min-h-screen bg-[#FDFCF8] flex items-center overflow-hidden">
      <HeroMesh />

      {/* Glow verde */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(181,136,46,0.06) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Texto */}
          <div>
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2 bg-[#B5882E]/10 border border-[#B5882E]/30 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#B5882E] animate-pulse" />
              <span className="text-[#C9A03E] text-sm font-medium">Disponível para iOS, Android e Web</span>
            </div>

            {/* Headline — line reveal */}
            <div className="hero-line-1 overflow-hidden mb-2">
              <span className="line-inner block text-5xl lg:text-7xl font-black text-[#1A1816] leading-[1.05] tracking-tight">
                Finanças feitas para
              </span>
            </div>

            {/* Palavra rotativa */}
            <div className="hero-word overflow-hidden mb-6" style={{ height: '1.2em' }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={idx}
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.42, ease: [0.33, 1, 0.68, 1] }}
                  className="block text-5xl lg:text-7xl font-black text-[#B5882E] leading-[1.2] tracking-tight"
                >
                  {PALAVRAS[idx]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Subtítulo */}
            <p className="hero-sub text-[#6B6257] text-lg lg:text-xl leading-relaxed mb-10 max-w-lg">
              Pactum reúne controle de gastos, receitas, investimentos e metas num painel familiar compartilhado em tempo real. Para usuários e para desenvolvedores.
            </p>

            {/* CTAs */}
            <div className="hero-ctas flex flex-wrap gap-4 mb-12">
              <motion.a href="#" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold px-8 py-4 rounded-xl text-base transition-colors">
                Começar grátis
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </motion.a>
              <motion.a href="/developers" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border border-[#D8CFBF] hover:border-[#B5882E] text-[#1A1816] px-8 py-4 rounded-xl text-base transition-colors font-medium">
                Ver a API
              </motion.a>
            </div>

            {/* Tags */}
            <div className="hero-tags flex flex-wrap gap-3">
              {['iOS nativo', 'Android nativo', 'Web browser', 'API REST'].map(p => (
                <span key={p} className="text-xs text-[#9E9285] border border-[#E8E1D4] rounded-full px-3 py-1.5">{p}</span>
              ))}
            </div>
          </div>

          {/* Mockup */}
          <div className="hero-phone hidden lg:flex justify-center items-center">
            <div className="relative">
              <div className="absolute -inset-8 bg-[#B5882E]/08 rounded-3xl blur-3xl" />
              <div className="relative bg-[#EDE7D6] rounded-[44px] p-3 border border-[#D4CCBA] shadow-2xl"
                style={{ boxShadow: '0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px #2E2E38' }}>
                <div className="rounded-[36px] overflow-hidden w-[280px]">
                  <Image
                    src="/pactumapp.jpeg"
                    alt="Pactum App — Dashboard"
                    width={280}
                    height={560}
                    style={{ width: '100%', height: 'auto' }}
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute top-5 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-[#FDFCF8] rounded-full" />
              </div>

              {/* Card saldo */}
              <motion.div
                className="hero-card-1 absolute -left-16 top-1/4 bg-[#EDE7D6] border border-[#D4CCBA] rounded-2xl p-4 shadow-xl min-w-[140px]"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="text-[#9E9285] text-xs mb-1">Saldo do mês</p>
                <p className="text-[#B5882E] text-xl font-bold">+R$ 3.570</p>
              </motion.div>

              {/* Card gastos */}
              <motion.div
                className="hero-card-2 absolute -right-12 bottom-1/3 bg-[#EDE7D6] border border-[#D4CCBA] rounded-2xl p-4 shadow-xl"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              >
                <p className="text-[#9E9285] text-xs mb-1">Gastos</p>
                <p className="text-red-400 text-lg font-bold">-R$ 2.230</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[#9E9285] text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#9E9285] to-transparent" />
      </motion.div>
    </section>
  )
}
