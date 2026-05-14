'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const MODULES = [
  {
    icon: '🏠',
    title: 'Dashboard Familiar',
    tag: 'Core',
    desc: 'Feed compartilhado com saldo, lançamentos recentes e alertas em tempo real. Todos da família veem o mesmo painel.',
    features: [
      'Saldo consolidado da família',
      'Feed de lançamentos em tempo real',
      'Alertas de metas e vencimentos',
      'Visão individual ou familiar',
    ],
  },
  {
    icon: '💸',
    title: 'Lançamentos & Receitas',
    tag: 'Finanças',
    desc: 'Registre despesas e receitas com categorias, datas de vencimento e recorrência automática.',
    features: [
      'Categorias personalizadas',
      'Recorrência mensal/semanal',
      'Importação por CSV',
      'Filtros e busca avançados',
    ],
  },
  {
    icon: '📈',
    title: 'Portfólio de Investimentos',
    tag: 'Investimentos',
    desc: 'Cotações ao vivo integradas com cálculo de P&L, NAV, IRR e TWR para cada carteira.',
    features: [
      'P&L e NAV em tempo real',
      'IRR e TWR histórico',
      'Multi-carteira',
      'Gráfico de evolução patrimonial',
    ],
  },
  {
    icon: '🎯',
    title: 'Metas Financeiras',
    tag: 'Planejamento',
    desc: 'Crie metas individuais ou familiares com prazo, valor-alvo e acompanhamento visual de progresso.',
    features: [
      'Metas individuais e familiares',
      'Barra de progresso animada',
      'Notificações de marco atingido',
      'Projeção de conclusão',
    ],
  },
  {
    icon: '💬',
    title: 'Chat da Família',
    tag: 'Comunicação',
    desc: 'Canal de comunicação integrado com notificações automáticas para cada gasto registrado.',
    features: [
      'Mensagens em tempo real',
      'Notificações de lançamentos',
      'Comentários em transações',
      'Histórico completo',
    ],
  },
  {
    icon: '📊',
    title: 'Relatórios Detalhados',
    tag: 'Analytics',
    desc: 'Gráficos interativos de despesas versus receitas por categoria e mês. Exporte em PDF.',
    features: [
      'Gráficos por categoria',
      'Comparativo mensal/anual',
      'Exportação em PDF',
      'Filtros personalizados',
    ],
  },
]

const PLATFORMS = [
  { name: 'iOS',     icon: '🍎', desc: 'App nativo Swift + React Native' },
  { name: 'Android', icon: '🤖', desc: 'App nativo Kotlin + React Native' },
  { name: 'Web',     icon: '🌐', desc: 'Next.js com SSR' },
  { name: 'API',     icon: '⚡', desc: 'Ruby on Rails REST' },
]

export default function ProdutosPage() {
  return (
    <main className="bg-[#FDFCF8] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="max-w-3xl">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Produtos</p>
            <h1 className="text-5xl lg:text-7xl font-black text-[#1A1816] tracking-tight leading-tight mb-6">
              Seis módulos.<br />Um ecossistema.
            </h1>
            <p className="text-[#6B6257] text-xl leading-relaxed">
              Cada funcionalidade do Pactum foi projetada para trabalhar em conjunto, dando à sua família
              uma visão financeira completa e integrada.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Modules grid */}
      <section className="py-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-xs font-semibold tracking-[3px] uppercase text-[#9E9285] mb-10">
            Módulos
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E1D4]">
            {MODULES.map((m, i) => (
              <motion.div
                key={m.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ backgroundColor: 'rgba(181,136,46,0.04)' }}
                className="bg-[#FDFCF8] p-8 group cursor-default transition-colors"
              >
                <div className="flex items-start justify-between mb-5">
                  <span className="text-3xl">{m.icon}</span>
                  <span className="text-[#B5882E] text-[10px] font-semibold tracking-[2px] uppercase bg-[#B5882E]/10 px-2.5 py-1 rounded-full">
                    {m.tag}
                  </span>
                </div>
                <h3 className="text-[#1A1816] font-bold text-lg mb-3 group-hover:text-[#B5882E] transition-colors">{m.title}</h3>
                <p className="text-[#6B6257] text-sm leading-relaxed mb-5">{m.desc}</p>
                <ul className="flex flex-col gap-2">
                  {m.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-[#9E9285] text-xs">
                      <span className="w-1 h-1 rounded-full bg-[#B5882E] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Plataformas */}
      <section className="py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="text-center mb-14">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Plataformas</p>
            <h2 className="text-4xl lg:text-5xl font-black text-[#1A1816] tracking-tight">
              Disponível em toda parte
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PLATFORMS.map((p, i) => (
              <motion.div
                key={p.name}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="bg-[#FAFAF5] border border-[#D4CCBA] rounded-2xl p-7 text-center cursor-default"
              >
                <span className="text-4xl mb-4 block">{p.icon}</span>
                <p className="text-[#1A1816] font-bold text-lg mb-1">{p.name}</p>
                <p className="text-[#9E9285] text-xs">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
