'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const STACK = [
  { name: 'Ruby on Rails',  role: 'API & Backend',       color: '#CC342D' },
  { name: 'React Native',   role: 'iOS & Android',        color: '#61DAFB' },
  { name: 'Next.js',        role: 'Web App',              color: '#FFFFFF' },
  { name: 'PostgreSQL',     role: 'Banco de dados',       color: '#336791' },
  { name: 'Sidekiq + Redis','role': 'Jobs assíncronos',   color: '#DC382D' },
  { name: 'JWT + Devise',   role: 'Autenticação',         color: '#3D9E6E' },
]

const VALUES = [
  {
    icon: '🎯',
    title: 'Foco real no produto',
    desc: 'Cada funcionalidade existe porque resolve um problema concreto de quem gerencia o dinheiro de uma família.',
  },
  {
    icon: '🔐',
    title: 'Segurança por padrão',
    desc: 'Autenticação JWT multi-tenant, dados isolados por família, rate limiting automático — nada negociável.',
  },
  {
    icon: '⚡',
    title: 'Engenharia pragmática',
    desc: 'Tecnologias maduras com decisões justificadas. Rails, Postgres, Redis — comprovados em produção.',
  },
  {
    icon: '🌱',
    title: 'Construído para crescer',
    desc: 'API versionada, arquitetura stateless, white-label pronto. Escala com você.',
  },
]

export default function SobrePage() {
  return (
    <main className="bg-[#FDFCF8] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-3xl">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Sobre nós</p>
            <h1 className="text-5xl lg:text-7xl font-black text-[#1A1816] tracking-tight leading-tight mb-6">
              Construído por quem<br />usa no dia a dia
            </h1>
            <p className="text-[#6B6257] text-xl leading-relaxed">
              O Pactum nasceu da frustração com apps financeiros que ignoram o contexto familiar.
              Construímos o que gostaríamos de ter — e abrimos a API para que outros possam fazer o mesmo.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Missão */}
      <section className="py-24 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
              <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Missão</p>
              <h2 className="text-4xl font-black text-[#1A1816] tracking-tight leading-snug mb-6">
                Gestão financeira que toda a família entende
              </h2>
              <p className="text-[#6B6257] leading-relaxed text-lg mb-6">
                A maioria dos apps financeiros foi pensada para indivíduos. O Pactum foi pensado para famílias —
                com dashboard compartilhado, metas em conjunto, chat integrado e controle coletivo das finanças.
              </p>
              <p className="text-[#6B6257] leading-relaxed text-lg">
                Para desenvolvedores e empresas, oferecemos a mesma infraestrutura via API REST —
                para que você não precise construir tudo do zero.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { n: '4+',     label: 'Módulos integrados' },
                { n: 'API',    label: 'REST documentada' },
                { n: 'Multi',  label: 'Plataformas nativas' },
                { n: '100%',   label: 'Foco em privacidade' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  whileHover={{ scale: 1.04 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-[#FAFAF5] border border-[#D4CCBA] rounded-2xl p-7 text-center"
                >
                  <p className="text-4xl font-black text-[#B5882E] mb-2">{s.n}</p>
                  <p className="text-[#9E9285] text-sm">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-24 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-3">Princípios</p>
            <h2 className="text-4xl font-black text-[#1A1816] tracking-tight">O que guia nossas decisões</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-px bg-[#E8E1D4]">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-[#FDFCF8] p-8"
              >
                <span className="text-3xl mb-5 block">{v.icon}</span>
                <h3 className="text-[#1A1816] font-bold text-lg mb-3">{v.title}</h3>
                <p className="text-[#6B6257] text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-24 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-14">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-3">Tecnologia</p>
            <h2 className="text-4xl font-black text-[#1A1816] tracking-tight">Stack técnico</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {STACK.map((s, i) => (
              <motion.div
                key={s.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.03 }}
                className="bg-[#FAFAF5] border border-[#D4CCBA] rounded-2xl p-6 group cursor-default"
              >
                <div className="w-2 h-2 rounded-full mb-4" style={{ background: s.color }} />
                <p className="text-[#1A1816] font-bold text-base mb-1">{s.name}</p>
                <p className="text-[#9E9285] text-xs">{s.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato */}
      <section className="py-24" id="contato">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Contato</p>
            <h2 className="text-4xl lg:text-5xl font-black text-[#1A1816] tracking-tight mb-6">
              Vamos conversar
            </h2>
            <p className="text-[#6B6257] text-lg leading-relaxed mb-10">
              Quer integrar a API nos seus produtos, discutir white-label ou só entender melhor o Pactum?
              Fale com a gente.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="mailto:contato@pactum.app"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold px-8 py-4 rounded-xl text-sm transition-colors"
              >
                contato@pactum.app
              </motion.a>
              <motion.a
                href="/developers"
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="border border-[#B5882E] text-[#B5882E] hover:bg-[#B5882E] hover:text-[#1A1816] font-bold px-8 py-4 rounded-xl text-sm transition-all"
              >
                Ver documentação →
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
