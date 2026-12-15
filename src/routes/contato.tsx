import { createFileRoute } from '@tanstack/react-router'
import { Clock, Instagram, MapPin, MessageCircle } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { BARBERS, BARBERSHOP, OPENING_HOURS } from '../data/barbershop'

const PAGE_TITLE = 'Contato e agendamento — Barbearia Life Style'
const PAGE_DESC =
  'Agende seu horário pelo WhatsApp com Lucas ou Thiago, ou visite a Barbearia Life Style em Itaquaquecetuba.'

export const Route = createFileRoute('/contato')({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: 'description', content: PAGE_DESC },
      { property: 'og:title', content: PAGE_TITLE },
      { property: 'og:description', content: PAGE_DESC },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: ContactPage,
})

function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="inline-flex items-center gap-3 font-display text-xs font-semibold tracking-[0.2em] uppercase text-amber">
          <span aria-hidden="true" className="h-px w-6 bg-amber" />
          <span>Agendamento</span>
        </p>
        <h1 className="mt-4 font-display text-5xl font-extrabold tracking-tight uppercase text-ink sm:text-6xl lg:text-7xl">
          Entre em <span className="text-amber">Contato</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
          Estamos prontos para atender você. Agende seu horário pelos nossos
          canais.
        </p>
      </section>

      <div className="barber-stripe" aria-hidden="true" />

      <section className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {BARBERS.map((barber, index) => (
            <Reveal key={barber.id} delay={index * 0.06}>
              <article className="card-surface flex h-full flex-col justify-between p-7">
                <div>
                  <MessageCircle
                    className="h-6 w-6 text-amber"
                    aria-hidden="true"
                  />
                  <h2 className="mt-5 font-display text-xl font-bold uppercase text-ink">
                    WhatsApp do {barber.name}
                  </h2>
                  <p className="mt-1 font-display text-lg font-bold text-amber">
                    {barber.phoneDisplay}
                  </p>
                  <p className="mt-2 text-sm text-muted">
                    {barber.shortSpecialty}
                  </p>
                </div>
                <a
                  href={barber.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-6 w-full py-2.5 text-xs"
                >
                  Agendar com {barber.name}
                </a>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.12}>
            <article className="card-surface flex h-full flex-col justify-between p-7">
              <div>
                <Instagram className="h-6 w-6 text-amber" aria-hidden="true" />
                <h2 className="mt-5 font-display text-xl font-bold uppercase text-ink">
                  Instagram
                </h2>
                <p className="mt-1 font-display text-lg font-bold text-amber">
                  {BARBERSHOP.instagramHandle}
                </p>
                <p className="mt-2 text-sm text-muted">
                  Acompanhe nossos trabalhos e novidades.
                </p>
              </div>
              <a
                href={BARBERSHOP.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline mt-6 w-full py-2.5 text-xs"
              >
                Seguir no Instagram
              </a>
            </article>
          </Reveal>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <div className="card-surface flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold uppercase text-ink">
                  <MapPin className="h-5 w-5 text-amber" aria-hidden="true" />
                  <span>Nosso endereço</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {BARBERSHOP.addressLine1}
                  <br />
                  {BARBERSHOP.addressLine2}
                </p>
                <a
                  href={BARBERSHOP.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline mt-5 px-5 py-2 text-xs"
                >
                  Ver no mapa
                </a>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <h2 className="flex items-center gap-2.5 font-display text-xl font-bold uppercase text-ink">
                  <Clock className="h-5 w-5 text-amber" aria-hidden="true" />
                  <span>Horário de funcionamento</span>
                </h2>
                <dl className="mt-4 divide-y divide-border">
                  {OPENING_HOURS.map((item) => (
                    <div
                      key={item.day}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <dt className="text-muted">{item.day}</dt>
                      <dd
                        className={`font-display font-bold uppercase ${
                          item.hours === 'Fechado' ? 'text-muted' : 'text-ink'
                        }`}
                      >
                        {item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-md border border-border bg-surface">
              <img
                src="/images/barbearia-fachada.webp"
                alt="Fachada da Barbearia Life Style"
                width={1600}
                height={1508}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-md border border-border bg-surface">
            <iframe
              title="Mapa de localização da Barbearia Life Style"
              src={BARBERSHOP.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-80"
            />
          </div>
        </Reveal>
      </section>

      <div className="barber-stripe" aria-hidden="true" />
    </>
  )
}
