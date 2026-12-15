import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { ServiceRow } from '../components/ServiceRow'
import { CORTES_E_BARBA, QUIMICA } from '../data/barbershop'

const PAGE_TITLE = 'Serviços e preços — Barbearia Life Style'
const PAGE_DESC =
  'Cortes, barba e química feitos com técnica e capricho. Confira a tabela completa da Barbearia Life Style.'

export const Route = createFileRoute('/servicos')({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: 'description', content: PAGE_DESC },
      { property: 'og:title', content: PAGE_TITLE },
      { property: 'og:description', content: PAGE_DESC },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: ServicesPage,
})

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="inline-flex items-center gap-3 font-display text-xs font-semibold tracking-[0.2em] uppercase text-amber">
          <span aria-hidden="true" className="h-px w-6 bg-amber" />
          <span>Tabela de preços</span>
        </p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight uppercase text-ink sm:text-6xl lg:text-7xl">
          Nossos <span className="text-amber">Serviços</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Cortes, barba e química feitos com técnica e capricho. Escolha o seu e
          agende pelo WhatsApp.
        </p>
      </section>

      <div className="barber-stripe" aria-hidden="true" />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="card-surface h-full p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold uppercase text-amber">
                Cortes e barba
              </h2>
              <ul className="mt-5 divide-y divide-white/5">
                {CORTES_E_BARBA.map((item) => (
                  <ServiceRow key={item.name} item={item} />
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card-surface h-full p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold uppercase text-amber">
                Química
              </h2>
              <ul className="mt-5 divide-y divide-white/5">
                {QUIMICA.map((item) => (
                  <ServiceRow key={item.name} item={item} />
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="mt-6 text-xs text-muted">
          Valores sujeitos a alteração. Consulte no atendimento.
        </p>

        <Reveal delay={0.12} className="mt-10">
          <div className="flex flex-col justify-between gap-6 rounded-md border border-amber/40 bg-surface p-7 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase text-ink sm:text-3xl">
                Pronto para renovar o visual?
              </h2>
              <p className="mt-1 text-sm text-muted">
                Fale com o Lucas ou o Thiago e garanta seu horário.
              </p>
            </div>
            <Link to="/contato" className="btn-primary shrink-0 px-6 py-3 text-xs">
              <span>Agendar horário</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <div className="barber-stripe" aria-hidden="true" />
    </>
  )
}
