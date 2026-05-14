'use client'
import { motion } from 'framer-motion'
import SectionTag from '@/components/atoms/SectionTag'
import Button from '@/components/atoms/Button'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

export default function CtaFinal() {
  return (
    <section className="bg-[#1A1816] py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="text-center mb-16">
          <SectionTag className="text-[#C9A03E] justify-center">Comece agora</SectionTag>
          <h2 className="text-4xl lg:text-6xl font-black text-[#F5EDD8] tracking-tight leading-tight mb-5 max-w-2xl mx-auto">
            Pronto para colocar o Pactum em produção?
          </h2>
          <p className="text-[#9E9285] text-lg max-w-lg mx-auto leading-relaxed">
            Conheça a documentação, explore os endpoints ou entre em contato para falar sobre integração e parceria.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {/* Usuário */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="bg-[rgba(245,240,232,0.06)] border border-[rgba(181,136,46,0.2)] rounded-2xl p-8 group cursor-default"
          >
            <div className="w-10 h-10 rounded-xl bg-[#B5882E]/20 border border-[#B5882E]/30 flex items-center justify-center mb-5">
              <span className="text-lg">📱</span>
            </div>
            <h3 className="text-[#F5EDD8] font-bold text-xl mb-3">Para usuários</h3>
            <p className="text-[#9E9285] text-sm leading-relaxed mb-6">
              Controle financeiro completo para você e sua família. Grátis para começar.
            </p>
            <Button href="#" variant="primary" className="w-full justify-center py-3.5">
              Criar conta grátis
            </Button>
          </motion.div>

          {/* Dev */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="bg-[rgba(245,240,232,0.04)] border border-[rgba(181,136,46,0.35)] rounded-2xl p-8 group cursor-default"
          >
            <div className="w-10 h-10 rounded-xl bg-[#B5882E]/15 border border-[#B5882E]/30 flex items-center justify-center mb-5">
              <span className="text-lg">⚡</span>
            </div>
            <h3 className="text-[#F5EDD8] font-bold text-xl mb-3">Para desenvolvedores</h3>
            <p className="text-[#9E9285] text-sm leading-relaxed mb-6">
              Integre gestão financeira nos seus produtos via API REST com documentação completa.
            </p>
            <Button href="/developers" variant="ghost-dark" className="w-full justify-center py-3.5">
              Ver documentação →
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
