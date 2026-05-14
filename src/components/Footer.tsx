import Link from 'next/link'

const COLS = [
  {
    title: 'Produto',
    links: [
      { label: 'Soluções',  href: '/solucoes' },
      { label: 'Produtos',  href: '/produtos' },
      { label: 'Recursos',  href: '/recursos' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    title: 'Developers',
    links: [
      { label: 'Documentação', href: '/developers' },
      { label: 'API Reference', href: '/developers#api' },
      { label: 'Autenticação',  href: '/developers#auth' },
      { label: 'Endpoints',     href: '/developers#endpoints' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nós',   href: '/sobre' },
      { label: 'Contato',     href: '/sobre#contato' },
      { label: 'Blog',        href: '/recursos' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#FDFCF8] border-t border-[#E8E1D4]">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-[#B5882E] flex items-center justify-center">
                <span className="text-[#1A1816] font-black text-xs">P</span>
              </div>
              <span className="text-[#1A1816] font-bold text-lg tracking-widest">PACTUM</span>
            </div>
            <p className="text-[#9E9285] text-sm leading-relaxed max-w-[200px]">
              Gestão financeira para toda a família. iOS, Android, Web e API.
            </p>
          </div>

          {/* Links */}
          {COLS.map(col => (
            <div key={col.title}>
              <p className="text-[#1A1816] text-sm font-semibold mb-4">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map(l => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[#9E9285] hover:text-[#1A1816] text-sm transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E8E1D4] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#9E9285] text-xs">
            Construído com Ruby on Rails + React Native · Pactum © 2025
          </p>
          <div className="flex gap-6">
            {['Privacidade', 'Termos', 'Segurança'].map(l => (
              <a key={l} href="#" className="text-[#9E9285] hover:text-[#1A1816] text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
