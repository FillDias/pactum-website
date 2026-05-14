import SectionTag from '@/components/atoms/SectionTag'

interface Props {
  tag: string
  title: React.ReactNode
  subtitle?: string
  center?: boolean
  light?: boolean
  className?: string
}

export default function SectionHeader({ tag, title, subtitle, center = false, light = false, className = '' }: Props) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      <SectionTag>{tag}</SectionTag>
      <h2 className={`text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-5 ${light ? 'text-[#F5EDD8]' : 'text-[#1A1816]'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg leading-relaxed ${center ? 'max-w-lg mx-auto' : 'max-w-xl'} ${light ? 'text-[#9E9285]' : 'text-[#6B6257]'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
