'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const CODE = [
  { t: 'comment', v: '# Saldo familiar do mês' },
  { t: 'cmd',     v: 'curl -X GET \\' },
  { t: 'url',     v: '  "https://api.pactum.app/v1/saldo' },
  { t: 'url',     v: '   ?escopo=familia&mes=5&ano=2026" \\' },
  { t: 'header',  v: '  -H "Authorization: Bearer {token}"' },
  { t: 'blank',   v: '' },
  { t: 'brace',   v: '{' },
  { t: 'val',     v: '  "saldo":          3570.10,' },
  { t: 'val',     v: '  "total_receitas": 5800.00,' },
  { t: 'val',     v: '  "total_gastos":   2229.90,' },
  { t: 'val',     v: '  "positivo":       true' },
  { t: 'brace',   v: '}' },
]

const COLOR: Record<string, string> = {
  comment: '#9E9285',
  cmd:     '#F5EED8',
  url:     '#C4B898',
  header:  '#7C9EE8',
  brace:   '#F5EED8',
  val:     '#C9A03E',
  blank:   'transparent',
}

const ENDPOINTS = [
  { method: 'GET',  path: '/saldo',         desc: 'Saldo mensal calculado' },
  { method: 'GET',  path: '/lancamentos',   desc: 'Despesas e receitas filtradas' },
  { method: 'POST', path: '/auth/login',    desc: 'Autenticação JWT' },
  { method: 'POST', path: '/familias',      desc: 'Criar grupo familiar' },
  { method: 'GET',  path: '/investimentos', desc: 'Portfólio completo' },
  { method: 'GET',  path: '/metas',         desc: 'Metas financeiras' },
]

const DIFFS = [
  { title: 'Stateless',        desc: 'JWT puro — escala horizontal sem sessão no servidor' },
  { title: 'Multi-tenant',     desc: 'Dados isolados por família, sem vazamentos entre contas' },
  { title: 'Versionada',       desc: '/api/v1/ — novas versões sem quebrar integrações existentes' },
  { title: 'Rate limiting',    desc: 'rack-attack bloqueia abusos por IP automaticamente' },
  { title: 'Queue assíncrona', desc: 'Sidekiq + Redis para jobs sem bloquear os requests' },
]

export default function ApiSection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    let killed = false

    import('gsap').then(async ({ gsap }) => {
      if (killed || !root.current) return
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const header    = root.current.querySelector('.api-header')
      const diffs     = root.current.querySelectorAll('.api-diff-item')
      const lines     = root.current.querySelectorAll('.terminal-line')
      const endpoints = root.current.querySelectorAll('.endpoint-row')

      if (header)    gsap.set(header,    { opacity: 0, y: 50 })
      if (diffs)     gsap.set(diffs,     { opacity: 0, x: -30 })
      if (lines)     gsap.set(lines,     { opacity: 0, x: -12 })
      if (endpoints) gsap.set(endpoints, { opacity: 0, y: 20 })

      if (header) gsap.to(header, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: header, start: 'top 85%' },
      })

      if (diffs.length) gsap.to(diffs, {
        opacity: 1, x: 0, duration: 0.6, ease: 'power2.out', stagger: 0.1,
        scrollTrigger: { trigger: diffs[0], start: 'top 80%' },
      })

      if (lines.length) gsap.to(lines, {
        opacity: 1, x: 0, duration: 0.35, ease: 'power2.out', stagger: 0.07,
        scrollTrigger: { trigger: lines[0], start: 'top 78%' },
      })

      if (endpoints.length) gsap.to(endpoints, {
        opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.07,
        scrollTrigger: { trigger: endpoints[0], start: 'top 82%' },
      })
    })

    return () => { killed = true }
  }, [])

  return (
    <section ref={root} className="bg-[#FDFCF8] border-t border-[#E8E1D4] py-32">
      <div className="max-w-[1200px] mx-auto px-6">

        <div className="api-header max-w-2xl mb-20">
          <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">API Pactum</p>
          <h2 className="text-4xl lg:text-6xl font-black text-[#1A1816] tracking-tight leading-tight mb-6">
            Uma API financeira pronta para integrar
          </h2>
          <p className="text-[#6B6257] text-lg leading-relaxed">
            A API REST do Pactum expõe toda a lógica do app. Autenticação, grupos familiares, lançamentos, investimentos e metas — sem construir do zero.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[2.5px] uppercase text-[#9E9285] mb-4">Diferenciais técnicos</p>
            <div className="w-full h-px bg-[#E8E1D4] mb-0" />
            {DIFFS.map(d => (
              <div key={d.title} className="api-diff-item flex gap-5 py-6 border-b border-[#E8E1D4]">
                <div className="w-2 h-2 rounded-full bg-[#B5882E] mt-2 flex-shrink-0" />
                <div>
                  <p className="text-[#1A1816] font-semibold text-base mb-1">{d.title}</p>
                  <p className="text-[#9E9285] text-sm leading-relaxed">{d.desc}</p>
                </div>
              </div>
            ))}
            <motion.a href="/developers" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 mt-8 bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold px-7 py-4 rounded-xl transition-colors text-sm">
              Explorar documentação
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.a>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden border border-[#E8E1D4]">
              <div className="flex items-center gap-2 px-5 py-3 bg-[#1A1816] border-b border-[#333]">
                {['#FF5F57','#FFBD2E','#28CA41'].map(c => (
                  <div key={c} style={{ background: c }} className="w-2.5 h-2.5 rounded-full" />
                ))}
                <span className="text-[#9E9285] text-xs font-mono ml-2">GET /api/v1/saldo</span>
              </div>
              <div className="bg-[#0F0F12] p-6">
                {CODE.map((l, i) => (
                  <p key={i} style={{ color: COLOR[l.t] }} className="terminal-line font-mono text-sm leading-[1.7]">
                    {l.v || ' '}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[2.5px] uppercase text-[#9E9285] mb-3">Endpoints</p>
              <div className="flex flex-col gap-2">
                {ENDPOINTS.map(ep => (
                  <motion.div key={ep.path} whileHover={{ x: 4 }}
                    className="endpoint-row flex items-center gap-4 bg-[#EDE7D6] border border-[#E8E1D4] rounded-xl px-5 py-3.5 cursor-default">
                    <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-lg flex-shrink-0 ${
                      ep.method === 'GET' ? 'bg-[#B5882E]/15 text-[#B5882E]' : 'bg-[#7C9EE8]/15 text-[#7C9EE8]'
                    }`}>
                      {ep.method}
                    </span>
                    <span className="font-mono text-sm text-[#1A1816] flex-1">{ep.path}</span>
                    <span className="text-[#9E9285] text-xs hidden sm:block">{ep.desc}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
