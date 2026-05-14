'use client'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
}

export default function CtaFinal() {
  return (
    <section className="bg-[#FDFCF8] border-t border-[#E8E1D4] py-28">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-black text-[#1A1816] tracking-tight leading-tight mb-5 max-w-2xl mx-auto">
            Pronto para colocar o Pactum em produção?
          </h2>
          <p className="text-[#6B6257] text-lg max-w-lg mx-auto leading-relaxed">
            Conheça a documentação, explore os endpoints ou entre em contato para falar sobre integração e parceria.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {/* Usuário */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="bg-[#F5F0E8] border border-[#D4CCBA] rounded-2xl p-8 group cursor-default"
          >
            <div className="w-10 h-10 rounded-xl bg-[#B5882E]/15 border border-[#B5882E]/25 flex items-center justify-center mb-5">
              <span className="text-lg">📱</span>
            </div>
            <h3 className="text-[#1A1816] font-bold text-xl mb-3">Para usuários</h3>
            <p className="text-[#6B6257] text-sm leading-relaxed mb-6">
              Controle financeiro completo para você e sua família. Grátis para começar.
            </p>
            <motion.a href="#" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="block text-center bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] font-bold py-3.5 rounded-xl text-sm transition-colors">
              Criar conta grátis
            </motion.a>
          </motion.div>

          {/* Dev */}
          <motion.div
            variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.03, y: -4 }}
            className="bg-[#EDF5F0] border border-[#B5882E]/25 rounded-2xl p-8 group cursor-default"
          >
            <div className="w-10 h-10 rounded-xl bg-[#B5882E]/15 border border-[#B5882E]/30 flex items-center justify-center mb-5">
              <span className="text-lg">⚡</span>
            </div>
            <h3 className="text-[#1A1816] font-bold text-xl mb-3">Para desenvolvedores</h3>
            <p className="text-[#6B6257] text-sm leading-relaxed mb-6">
              Integre gestão financeira nos seus produtos via API REST com documentação completa.
            </p>
            <motion.a href="/developers" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="block text-center border border-[#B5882E] hover:bg-[#B5882E] text-[#B5882E] hover:text-[#1A1816] font-bold py-3.5 rounded-xl text-sm transition-all">
              Ver documentação →
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
