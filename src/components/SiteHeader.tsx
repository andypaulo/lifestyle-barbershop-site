import { Link, useRouterState } from '@tanstack/react-router'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const NAV_LINKS = [
  { to: '/', label: 'Início' },
  { to: '/servicos', label: 'Serviços' },
  { to: '/contato', label: 'Contato' },
] as const

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 text-ink focus-visible:rounded"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo-emblema.webp"
            alt="Barbearia Life Style"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full border border-white/15 object-cover"
          />
          <span className="font-display text-lg font-extrabold tracking-wider uppercase sm:text-xl">
            Barbearia <span className="text-amber">Life Style</span>
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.to
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`font-display text-sm font-semibold tracking-widest uppercase transition-colors ${
                  active ? 'text-amber' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <Link to="/contato" className="btn-primary px-4 py-2 text-xs">
            Agendar
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded border border-border text-ink transition-colors hover:border-amber md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Menu móvel"
          className="border-t border-border bg-bg px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.to
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={`py-2 font-display text-base font-semibold tracking-widest uppercase ${
                    active ? 'text-amber' : 'text-ink'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              to="/contato"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 w-full py-2.5 text-sm"
            >
              Agendar
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
