'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface Props {
  src: string
  alt: string
  widthClass?: string
  priority?: boolean
}

export default function PhoneMockup({ src, alt, widthClass = 'w-[260px] lg:w-[300px]', priority = false }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="relative"
    >
      <div className="absolute -inset-6 bg-[#B5882E]/06 rounded-3xl blur-2xl" />
      <div className="relative bg-[#17171C] rounded-[40px] p-2.5 border border-[#D4CCBA] shadow-2xl">
        <div className={`rounded-[32px] overflow-hidden ${widthClass}`}>
          <Image
            src={src}
            alt={alt}
            width={300}
            height={600}
            style={{ width: '100%', height: 'auto' }}
            className="object-cover"
            priority={priority}
          />
        </div>
      </div>
    </motion.div>
  )
}
