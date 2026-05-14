'use client'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const ENDPOINTS = [
  {
    id: 'auth',
    section: 'Autenticação',
    items: [
      {
        method: 'POST',
        path: '/api/v1/auth/login',
        desc: 'Autentica um usuário e retorna JWT de acesso.',
        body: `{
  "email": "user@exemplo.com",
  "password": "suaSenha"
}`,
        response: `{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "expires_in": 86400,
  "user": {
    "id": 1,
    "name": "João Silva",
    "email": "user@exemplo.com"
  }
}`,
      },
      {
        method: 'POST',
        path: '/api/v1/auth/refresh',
        desc: 'Renova o token JWT antes do vencimento.',
        body: `{ "token": "eyJhbGciOiJIUzI1NiJ9..." }`,
        response: `{ "token": "eyJhbGciOiJIUzI1NiJ9...", "expires_in": 86400 }`,
      },
      {
        method: 'DELETE',
        path: '/api/v1/auth/logout',
        desc: 'Invalida o token atual.',
        body: null,
        response: `{ "message": "Logout realizado com sucesso" }`,
      },
    ],
  },
  {
    id: 'saldo',
    section: 'Saldo',
    items: [
      {
        method: 'GET',
        path: '/api/v1/saldo',
        desc: 'Retorna saldo mensal calculado. Suporta filtro por família.',
        body: null,
        response: `{
  "saldo": 3570.10,
  "total_receitas": 5800.00,
  "total_gastos": 2229.90,
  "positivo": true,
  "mes": 5,
  "ano": 2026
}`,
      },
    ],
  },
  {
    id: 'lancamentos',
    section: 'Lançamentos',
    items: [
      {
        method: 'GET',
        path: '/api/v1/lancamentos',
        desc: 'Lista despesas e receitas com suporte a paginação e filtros.',
        body: null,
        response: `{
  "data": [
    {
      "id": 42,
      "descricao": "Supermercado",
      "valor": -350.00,
      "categoria": "Alimentação",
      "data": "2026-05-10",
      "recorrente": false
    }
  ],
  "meta": { "total": 128, "page": 1, "per_page": 20 }
}`,
      },
      {
        method: 'POST',
        path: '/api/v1/lancamentos',
        desc: 'Cria um novo lançamento de receita ou despesa.',
        body: `{
  "descricao": "Salário",
  "valor": 5800.00,
  "categoria": "Receita",
  "data": "2026-05-01",
  "recorrente": true
}`,
        response: `{ "id": 129, "descricao": "Salário", "valor": 5800.00, "created_at": "2026-05-01T09:00:00Z" }`,
      },
      {
        method: 'DELETE',
        path: '/api/v1/lancamentos/:id',
        desc: 'Remove um lançamento pelo ID.',
        body: null,
        response: `{ "message": "Lançamento removido" }`,
      },
    ],
  },
  {
    id: 'familias',
    section: 'Grupos Familiares',
    items: [
      {
        method: 'POST',
        path: '/api/v1/familias',
        desc: 'Cria um novo grupo familiar e retorna o código de convite.',
        body: `{ "nome": "Família Silva" }`,
        response: `{ "id": 7, "nome": "Família Silva", "codigo_convite": "SILVA2026" }`,
      },
      {
        method: 'POST',
        path: '/api/v1/familias/entrar',
        desc: 'Adiciona o usuário autenticado a uma família pelo código.',
        body: `{ "codigo": "SILVA2026" }`,
        response: `{ "familia_id": 7, "message": "Você entrou na família Silva" }`,
      },
    ],
  },
  {
    id: 'investimentos',
    section: 'Investimentos',
    items: [
      {
        method: 'GET',
        path: '/api/v1/investimentos',
        desc: 'Retorna o portfólio completo com P&L, NAV, IRR e TWR.',
        body: null,
        response: `{
  "nav_total": 48200.00,
  "pl_total": 6800.00,
  "irr": 0.142,
  "twr": 0.168,
  "ativos": [
    { "ticker": "PETR4", "quantidade": 100, "preco_medio": 28.50, "cotacao": 34.10, "pl": 560.00 }
  ]
}`,
      },
    ],
  },
  {
    id: 'metas',
    section: 'Metas Financeiras',
    items: [
      {
        method: 'GET',
        path: '/api/v1/metas',
        desc: 'Lista todas as metas com progresso atual.',
        body: null,
        response: `{
  "data": [
    {
      "id": 3,
      "titulo": "Viagem Europa",
      "valor_alvo": 15000.00,
      "valor_atual": 6200.00,
      "progresso": 0.41,
      "prazo": "2026-12-01"
    }
  ]
}`,
      },
      {
        method: 'POST',
        path: '/api/v1/metas',
        desc: 'Cria uma nova meta financeira.',
        body: `{ "titulo": "Reserva de emergência", "valor_alvo": 20000.00, "prazo": "2027-01-01" }`,
        response: `{ "id": 4, "titulo": "Reserva de emergência", "valor_alvo": 20000.00, "progresso": 0 }`,
      },
    ],
  },
]

const METHOD_STYLE: Record<string, string> = {
  GET:    'bg-[#B5882E]/15 text-[#B5882E]',
  POST:   'bg-[#7C9EE8]/15 text-[#7C9EE8]',
  DELETE: 'bg-[#E87C7C]/15 text-[#E87C7C]',
  PUT:    'bg-[#E8C47C]/15 text-[#E8C47C]',
}

const FEATURES = [
  { icon: '🔐', title: 'JWT Stateless',    desc: 'Autenticação sem sessão no servidor — escala horizontal nativa.' },
  { icon: '🏠', title: 'Multi-tenant',     desc: 'Dados isolados por família via Devise + Pundit. Nenhum vazamento entre contas.' },
  { icon: '⚡', title: 'Rate Limiting',    desc: 'rack-attack bloqueia abusos por IP automaticamente em produção.' },
  { icon: '🔄', title: 'Queue Assíncrona', desc: 'Sidekiq + Redis para notificações e jobs sem bloquear os requests.' },
  { icon: '📌', title: 'Versionada',       desc: '/api/v1/ — novas versões sem quebrar integrações existentes.' },
  { icon: '📄', title: 'JSON puro',        desc: 'Respostas padronizadas, sem envelope desnecessário.' },
]

export default function DevelopersPage() {
  return (
    <main className="bg-[#FDFCF8] min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <p className="text-[#B5882E] text-xs font-semibold tracking-[3px] uppercase mb-4">Documentação</p>
            <h1 className="text-5xl lg:text-7xl font-black text-[#1A1816] tracking-tight leading-tight mb-6">
              API Pactum
            </h1>
            <p className="text-[#6B6257] text-xl max-w-2xl leading-relaxed mb-10">
              API REST construída em Ruby on Rails. Autenticação JWT, grupos familiares multi-tenant,
              lançamentos, investimentos e metas — pronta para integrar nos seus produtos.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="bg-[#FAFAF5] border border-[#D4CCBA] text-[#6B6257] text-xs font-mono px-4 py-2 rounded-lg">
                Base URL: https://api.pactum.app/v1
              </span>
              <span className="bg-[#FAFAF5] border border-[#D4CCBA] text-[#6B6257] text-xs font-mono px-4 py-2 rounded-lg">
                Formato: JSON
              </span>
              <span className="bg-[#FAFAF5] border border-[#D4CCBA] text-[#6B6257] text-xs font-mono px-4 py-2 rounded-lg">
                Autenticação: Bearer JWT
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-20 border-b border-[#E8E1D4]">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.p variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="text-xs font-semibold tracking-[3px] uppercase text-[#9E9285] mb-8">
            Diferenciais técnicos
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E8E1D4]">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="bg-[#FDFCF8] p-7"
              >
                <span className="text-2xl mb-4 block">{f.icon}</span>
                <h3 className="text-[#1A1816] font-bold text-base mb-2">{f.title}</h3>
                <p className="text-[#9E9285] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Endpoints */}
      <section className="py-20" id="endpoints">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="mb-12">
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9E9285] mb-3">Referência</p>
            <h2 className="text-4xl font-black text-[#1A1816] tracking-tight">Endpoints</h2>
          </motion.div>

          <div className="flex flex-col gap-16">
            {ENDPOINTS.map(group => (
              <motion.div
                key={group.id}
                id={group.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
              >
                <h3 className="text-[#1A1816] font-bold text-xl mb-6 pb-4 border-b border-[#E8E1D4]">
                  {group.section}
                </h3>
                <div className="flex flex-col gap-6">
                  {group.items.map(ep => (
                    <div key={ep.path} className="bg-[#FAFAF5] border border-[#D4CCBA] rounded-2xl overflow-hidden">
                      {/* Header */}
                      <div className="flex items-center gap-4 px-6 py-4 border-b border-[#D4CCBA]">
                        <span className={`font-mono text-xs font-bold px-3 py-1.5 rounded-lg flex-shrink-0 ${METHOD_STYLE[ep.method] ?? METHOD_STYLE.GET}`}>
                          {ep.method}
                        </span>
                        <code className="text-[#1A1816] font-mono text-sm">{ep.path}</code>
                        <span className="text-[#9E9285] text-sm hidden md:block ml-auto">{ep.desc}</span>
                      </div>
                      {/* Body / Response */}
                      <div className={`grid ${ep.body ? 'md:grid-cols-2' : 'grid-cols-1'} divide-x divide-[#D4CCBA]`}>
                        {ep.body && (
                          <div className="p-6">
                            <p className="text-[#9E9285] text-xs font-semibold tracking-[2px] uppercase mb-3">Request Body</p>
                            <pre className="text-[#B5882E] font-mono text-xs leading-relaxed overflow-x-auto">{ep.body}</pre>
                          </div>
                        )}
                        <div className="p-6">
                          <p className="text-[#9E9285] text-xs font-semibold tracking-[2px] uppercase mb-3">Response 200</p>
                          <pre className="text-[#6B6257] font-mono text-xs leading-relaxed overflow-x-auto">{ep.response}</pre>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Auth section */}
      <section className="py-20 border-t border-[#E8E1D4]" id="auth">
        <div className="max-w-[1200px] mx-auto px-6">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <p className="text-xs font-semibold tracking-[3px] uppercase text-[#9E9285] mb-3">Guia rápido</p>
            <h2 className="text-4xl font-black text-[#1A1816] tracking-tight mb-8">Como autenticar</h2>
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <p className="text-[#6B6257] leading-relaxed mb-6">
                  Todas as rotas protegidas exigem o header <code className="text-[#B5882E] bg-[#FAFAF5] px-1.5 py-0.5 rounded text-xs">Authorization: Bearer {'<token>'}</code>.
                  O token é obtido via <code className="text-[#B5882E] bg-[#FAFAF5] px-1.5 py-0.5 rounded text-xs">POST /auth/login</code> e expira em 24 horas.
                </p>
                <ul className="flex flex-col gap-3">
                  {[
                    'Token JWT assinado com HS256',
                    'Expira em 86400 segundos (24h)',
                    'Renovação via /auth/refresh',
                    'Invalidação via /auth/logout',
                  ].map(it => (
                    <li key={it} className="flex items-center gap-3 text-[#6B6257] text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B5882E] flex-shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#D4CCBA]">
                <div className="flex items-center gap-2 px-5 py-3 bg-[#1A1816] border-b border-[#333]">
                  {['#FF5F57','#FFBD2E','#28CA41'].map(c => <div key={c} style={{ background: c }} className="w-2.5 h-2.5 rounded-full" />)}
                  <span className="text-[#9E9285] text-xs font-mono ml-2">Exemplo de request autenticado</span>
                </div>
                <div className="bg-[#0C0C0C] p-6">
                  <pre className="font-mono text-sm leading-[1.7] text-[#C8BFA8] overflow-x-auto">{`curl -X GET \\
  "https://api.pactum.app/v1/saldo" \\
  -H "Authorization: Bearer {seu_token}" \\
  -H "Content-Type: application/json"`}</pre>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
