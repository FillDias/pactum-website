'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

const CARDS = [
  {
    tag:   'Para famílias',
    title: 'Controle financeiro que todo mundo entende',
    items: ['Dashboard compartilhado', 'Chat e notificações', 'Metas em conjunto', 'iOS, Android e Web'],
    img:   '/pactumapp5.png',
    cta:   'Criar conta grátis',
    href:  '#',
  },
  {
    tag:   'Para desenvolvedores',
    title: 'Integre gestão financeira nos seus produtos',
    items: ['API REST documentada', 'JWT + Multi-tenant', 'Rate limiting incluso', 'Sidekiq + Redis'],
    img:   '/pactumapp6.png',
    cta:   'Ver a API',
    href:  '/developers',
  },
  {
    tag:   'Para empresas',
    title: 'White-label com sua marca',
    items: ['App com sua identidade', 'API exclusiva', 'SLA garantido', 'Suporte dedicado'],
    img:   '/pactumapp7.png',
    cta:   'Falar com time',
    href:  '/sobre',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

export default function ForWho() {
  return (
    <section className="bg-[#FDFCF8] border-t border-[#E8E1D4] py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-16">
          <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Para quem</p>
          <h2 className="text-4xl lg:text-5xl font-black text-[#1A1816] tracking-tight">
            Feito para cada perfil
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.tag}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group relative bg-[#F5F0E8] border border-[#D4CCBA] rounded-2xl overflow-hidden h-[440px] flex flex-col cursor-default"
            >
              {/* Imagem com gradient overlay */}
              <div className="relative flex-1 overflow-hidden">
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(17,17,17,0) 0%, rgba(17,17,17,0.95) 100%)' }} />
              </div>

              {/* Conteúdo */}
              <div className="relative p-6 bg-[rgba(17,17,17,0.85)]">
                <span className="text-xs text-[#B5882E] font-semibold tracking-[2px] uppercase mb-3 block">{c.tag}</span>
                <h3 className="text-[#F5EDD8] font-bold text-lg leading-snug mb-4">{c.title}</h3>
                <ul className="flex flex-col gap-1.5 mb-5">
                  {c.items.map(it => (
                    <li key={it} className="text-[#C4B898] text-xs flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#B5882E] flex-shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
                <a href={c.href}
                  className="inline-flex items-center gap-1.5 text-[#B5882E] text-sm font-semibold hover:gap-3 transition-all">
                  {c.cta}
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7h9M8 3.5L11.5 7 8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
