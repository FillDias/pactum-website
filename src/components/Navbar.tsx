'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'

const NAV = [
  { label: 'Soluções',          href: '/solucoes' },
  { label: 'Produtos',          href: '/produtos' },
  { label: 'Recursos',          href: '/recursos' },
  { label: 'Para Desenvolvedores', href: '/developers' },
  { label: 'Sobre',             href: '/sobre' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
          scrolled ? 'bg-[#FDFCF8]/95 backdrop-blur-md border-b border-[#E0D9CC]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-[#B5882E] flex items-center justify-center">
              <span className="text-[#1A1816] font-black text-xs">P</span>
            </div>
            <span className="text-[#1A1816] font-bold text-lg tracking-widest">PACTUM</span>
          </Link>

          {/* Links desktop */}
          <div className="hidden md:flex items-center gap-8">
            {NAV.map(n => (
              <Link
                key={n.href}
                href={n.href}
                className="text-[#6B6257] hover:text-[#1A1816] text-sm transition-colors duration-200 relative group"
              >
                {n.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#B5882E] group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          {/* CTAs desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="#" className="text-sm text-[#6B6257] hover:text-[#1A1816] transition-colors px-4 py-2">
              Entrar
            </Link>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-sm font-semibold bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816] px-5 py-2.5 rounded-lg transition-colors"
            >
              Começar grátis
            </motion.a>
          </div>

          {/* Hamburger mobile */}
          <button className="md:hidden text-[#1A1816] p-2" onClick={() => setOpen(!open)}>
            <div className={`w-5 h-px bg-[#1A1816] mb-1.5 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <div className={`w-5 h-px bg-[#1A1816] mb-1.5 transition-all ${open ? 'opacity-0' : ''}`} />
            <div className={`w-5 h-px bg-[#1A1816] transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </motion.nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#F5F0E8] border-b border-[#E0D9CC] md:hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV.map(n => (
                <Link key={n.href} href={n.href} onClick={() => setOpen(false)}
                  className="text-[#6B6257] hover:text-[#1A1816] text-base py-1 transition-colors">
                  {n.label}
                </Link>
              ))}
              <div className="border-t border-[#E0D9CC] pt-4 flex flex-col gap-3">
                <Link href="#" className="text-[#6B6257] hover:text-[#1A1816] text-sm py-1">Entrar</Link>
                <a href="#" className="bg-[#B5882E] text-[#1A1816] text-sm font-semibold px-5 py-3 rounded-lg text-center">
                  Começar grátis
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
