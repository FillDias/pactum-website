interface Props {
  children: React.ReactNode
  className?: string
}

export default function SectionTag({ children, className = '' }: Props) {
  return (
    <p className={`text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4 ${className}`}>
      {children}
    </p>
  )
}
