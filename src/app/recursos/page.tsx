'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const ARTICLES = [
  {
    tag: 'Produto',
    title: 'Como o Pactum calcula IRR e TWR no portfólio',
    desc: 'Entenda as métricas de rentabilidade usadas internamente e como elas se traduzem para o usuário final.',
    date: '8 mai 2026',
    read: '6 min',
  },
  {
    tag: 'API',
    title: 'Autenticação JWT multi-tenant: como construímos',
    desc: 'A arquitetura por trás do sistema de tokens que isola dados de cada família sem um único vazamento de escopo.',
    date: '2 mai 2026',
    read: '9 min',
  },
  {
    tag: 'Produto',
    title: 'Metas financeiras com progresso em tempo real',
    desc: 'Do design ao banco de dados — como implementamos metas compartilhadas por grupos familiares.',
    date: '24 abr 2026',
    read: '5 min',
  },
  {
    tag: 'Infraestrutura',
    title: 'Sidekiq + Redis: jobs assíncronos no Pactum',
    desc: 'Como usamos filas para enviar notificações, calcular cotações e processar relatórios sem travar os requests.',
    date: '18 abr 2026',
    read: '7 min',
  },
  {
    tag: 'API',
    title: 'Rate limiting com rack-attack: configuração e estratégia',
    desc: 'Como configuramos proteção automática contra abusos por IP, com thresholds distintos por tipo de endpoint.',
    date: '10 abr 2026',
    read: '4 min',
  },
  {
    tag: 'Produto',
    title: 'Chat familiar integrado: ActionCable em produção',
    desc: 'A decisão de usar WebSockets nativos do Rails para o chat e as trocas que fizemos ao longo do caminho.',
    date: '3 abr 2026',
    read: '8 min',
  },
]

const GUIDES = [
  {
    icon: '🚀',
    title: 'Primeiros passos com a API',
    desc: 'Do cadastro ao primeiro request autenticado em 5 minutos.',
    href: '/developers',
  },
  {
    icon: '🔐',
    title: 'Guia de autenticação JWT',
    desc: 'Como obter, renovar e invalidar tokens de acesso.',
    href: '/developers#auth',
  },
  {
    icon: '📦',
    title: 'Referência de endpoints',
    desc: 'Todos os endpoints com body, response e exemplos curl.',
    href: '/developers#endpoints',
  },
  {
    icon: '🏠',
    title: 'Grupos familiares multi-tenant',
    desc: 'Como criar e gerenciar grupos via API.',
    href: '/developers',
  },
]

const TAG_COLOR: Record<string, string> = {
  Produto:        'bg-[#B5882E]/10 text-[#B5882E]',
  API:            'bg-[#7C9EE8]/10 text-[#7C9EE8]',
  Infraestrutura: 'bg-[#E8C47C]/10 text-[#E8C47C]',
}

export default function RecursosPage() {
  return (
    <main className="bg-[#FDFCF8] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-3xl">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Recursos</p>
            <h1 className="text-5xl lg:text-7xl font-black text-[#1A1816] tracking-tight leading-tight mb-6">
              Blog & Guias
            </h1>
            <p className="text-[#6B6257] text-xl leading-relaxed">
              Artigos técnicos sobre o que construímos, como pensamos e as decisões de produto e engenharia por trás do Pactum.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick guides */}
      <section className="py-16 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-xs font-semibold tracking-[3px] uppercase text-[#9E9285] mb-8">
            Guias rápidos
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {GUIDES.map((g, i) => (
              <motion.a
                key={g.title}
                href={g.href}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-[#FAFAF5] border border-[#D4CCBA] rounded-2xl p-6 group cursor-pointer"
              >
                <span className="text-2xl mb-4 block">{g.icon}</span>
                <h3 className="text-[#1A1816] font-bold text-sm mb-2 group-hover:text-[#B5882E] transition-colors">{g.title}</h3>
                <p className="text-[#9E9285] text-xs leading-relaxed">{g.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-xs font-semibold tracking-[3px] uppercase text-[#9E9285] mb-10">
            Artigos recentes
          </motion.p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map((a, i) => (
              <motion.div
                key={a.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-[#FAFAF5] border border-[#D4CCBA] rounded-2xl p-7 cursor-default group"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className={`text-[10px] font-semibold tracking-[2px] uppercase px-2.5 py-1 rounded-full ${TAG_COLOR[a.tag] ?? 'bg-[#222] text-[#9E9285]'}`}>
                    {a.tag}
                  </span>
                  <span className="text-[#9E9285] text-xs">{a.read} leitura</span>
                </div>
                <h3 className="text-[#1A1816] font-bold text-base leading-snug mb-3 group-hover:text-[#B5882E] transition-colors">
                  {a.title}
                </h3>
                <p className="text-[#6B6257] text-sm leading-relaxed mb-5">{a.desc}</p>
                <p className="text-[#9E9285] text-xs">{a.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
