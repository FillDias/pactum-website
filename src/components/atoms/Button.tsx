'use client'
import { motion } from 'framer-motion'

type Variant = 'primary' | 'outline' | 'outline-brand' | 'ghost-dark'
type Size    = 'sm' | 'md' | 'lg'

interface Props {
  href?: string
  variant?: Variant
  size?: Size
  children: React.ReactNode
  className?: string
}

const VARIANTS: Record<Variant, string> = {
  'primary':       'bg-[#B5882E] hover:bg-[#9A7222] text-[#1A1816]',
  'outline':       'border border-[#D8CFBF] hover:border-[#B5882E] text-[#1A1816]',
  'outline-brand': 'border border-[#B5882E]/60 hover:bg-[#B5882E] text-[#C9A03E] hover:text-[#1A1816]',
  'ghost-dark':    'border border-[#B5882E]/60 hover:bg-[#B5882E] text-[#C9A03E] hover:text-[#1A1816]',
}

const SIZES: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-4 text-sm',
  lg: 'px-8 py-4 text-base',
}

export default function Button({ href = '#', variant = 'primary', size = 'md', children, className = '' }: Props) {
  return (
    <motion.a
      href={href}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {children}
    </motion.a>
  )
}
