import { Link } from '@tanstack/react-router'
import { Instagram, MapPin, MessageCircle } from 'lucide-react'
import { BARBERS, BARBERSHOP } from '../data/barbershop'

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border bg-[#0b0b0b]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display text-xl font-extrabold tracking-wider uppercase text-ink">
              Barbearia <span className="text-amber">Life Style</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {BARBERSHOP.footerSummary}
            </p>
            <nav
              aria-label="Rodapé"
              className="mt-5 flex flex-wrap gap-5 text-sm text-muted"
            >
              <Link to="/" className="transition-colors hover:text-amber">
                Início
              </Link>
              <Link
                to="/servicos"
                className="transition-colors hover:text-amber"
              >
                Serviços
              </Link>
              <Link
                to="/contato"
                className="transition-colors hover:text-amber"
              >
                Contato
              </Link>
            </nav>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold tracking-widest uppercase text-amber">
              Contato
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {BARBERS.map((barber) => (
                <li key={barber.id}>
                  <a
                    href={barber.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-ink"
                  >
                    <MessageCircle
                      className="h-4 w-4 shrink-0 text-amber"
                      aria-hidden="true"
                    />
                    <span>
                      {barber.name} — {barber.phoneDisplay}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BARBERSHOP.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-ink"
                >
                  <Instagram
                    className="h-4 w-4 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <span>{BARBERSHOP.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold tracking-widest uppercase text-amber">
              Localização
            </h2>
            <a
              href={BARBERSHOP.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-start gap-2.5 text-sm leading-relaxed text-muted transition-colors hover:text-ink"
            >
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                aria-hidden="true"
              />
              <span>
                {BARBERSHOP.addressLine1}
                <br />
                {BARBERSHOP.addressLine2}
              </span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© 2026 {BARBERSHOP.name}. Todos os direitos reservados.</p>
          <p>CNPJ: {BARBERSHOP.cnpj}</p>
        </div>
      </div>
    </footer>
  )
}
