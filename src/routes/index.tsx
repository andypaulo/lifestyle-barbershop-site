import { Link, createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  Clock,
  Eye,
  Heart,
  MapPin,
  MessageCircle,
  Target,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/Reveal'
import { ServiceRow } from '../components/ServiceRow'
import {
  BARBERS,
  BARBERSHOP,
  CORTES_E_BARBA,
  OPENING_HOURS,
  VALUES_LIST,
} from '../data/barbershop'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Barbearia Life Style — Estilo e tradição em Itaquaquecetuba' },
      { name: 'description', content: BARBERSHOP.tagline },
      {
        property: 'og:title',
        content: 'Barbearia Life Style — Estilo e tradição em Itaquaquecetuba',
      },
      { property: 'og:description', content: BARBERSHOP.tagline },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: HomePage,
})

function SectionEyebrow({ label }: { label: string }) {
  return (
    <p className="inline-flex items-center gap-3 font-display text-xs font-semibold tracking-[0.2em] uppercase text-amber">
      <span aria-hidden="true" className="h-px w-6 bg-amber" />
      <span>{label}</span>
    </p>
  )
}

function HomePage() {
  const reduced = useReducedMotion()
  const homeServices = CORTES_E_BARBA.slice(0, 5)

  return (
    <>
      <section
        data-enter="hero"
        className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24"
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <SectionEyebrow label={BARBERSHOP.city} />

          <h1 className="mt-4 font-display text-6xl leading-[0.92] font-extrabold tracking-tight uppercase text-ink sm:text-7xl lg:text-8xl">
            Barbearia
            <span className="block text-amber">Life Style</span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {BARBERSHOP.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contato" className="btn-primary px-6 py-3 text-sm">
              <span>Agendar horário</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/servicos" className="btn-outline px-6 py-3 text-sm">
              Ver serviços
            </Link>
          </div>

          <ul className="mt-10 grid gap-4 border-t border-border pt-6 text-xs text-muted sm:grid-cols-2">
            <li className="flex items-start gap-2.5">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                aria-hidden="true"
              />
              <span>{BARBERSHOP.hoursSummary}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-amber"
                aria-hidden="true"
              />
              <span>{BARBERSHOP.addressCompact}</span>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 -right-2.5 h-24 w-24 border-t-2 border-r-2 border-amber/70 rounded-tr-md"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-24 w-24 border-b-2 border-l-2 border-amber/70 rounded-bl-md"
          />
          <div className="overflow-hidden rounded-md border border-border bg-surface shadow-[0_0_60px_-15px_rgba(245,166,35,0.2)]">
            <img
              src="/images/barbearia-fachada.webp"
              alt="Fachada da Barbearia Life Style à noite, com a placa iluminada"
              width={1600}
              height={1508}
              className="aspect-[1600/1508] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </motion.div>
      </section>

      <div className="barber-stripe" aria-hidden="true" />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <SectionEyebrow label="Tabela de preços" />
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight uppercase text-ink sm:text-5xl">
              Nossos <span className="text-amber">Serviços</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
              Do corte do dia a dia à química completa, com preço justo e
              acabamento caprichado.
            </p>
            <Link
              to="/servicos"
              className="btn-outline mt-7 px-5 py-2.5 text-xs"
            >
              <span>Ver tabela completa</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="card-surface p-6 sm:p-8">
              <ul className="divide-y divide-white/5">
                {homeServices.map((item) => (
                  <ServiceRow key={item.name} item={item} />
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted">
                Valores sujeitos a alteração. Consulte no atendimento.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal className="text-center">
          <SectionEyebrow label="Quem somos" />
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight uppercase text-ink sm:text-5xl">
            Nossos <span className="text-amber">Princípios</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <Reveal delay={0.04}>
            <article className="card-surface h-full p-7">
              <Target className="h-6 w-6 text-amber" aria-hidden="true" />
              <h3 className="mt-5 font-display text-xl font-bold uppercase text-amber">
                Missão
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Entregar um atendimento personalizado que combine técnica, estilo
                e bem-estar, com cortes e cuidados masculinos de alta qualidade
                em um ambiente moderno e acolhedor. Cada cliente sai renovado —
                por dentro e por fora.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="card-surface h-full p-7">
              <Eye className="h-6 w-6 text-amber" aria-hidden="true" />
              <h3 className="mt-5 font-display text-xl font-bold uppercase text-amber">
                Visão
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Ser a barbearia preferida da região, reconhecida pela excelência
                nos serviços, pela constante evolução profissional e por uma
                experiência completa, onde tradição e inovação caminham juntas.
              </p>
            </article>
          </Reveal>

          <Reveal delay={0.16}>
            <article className="card-surface h-full p-7">
              <Heart className="h-6 w-6 text-amber" aria-hidden="true" />
              <h3 className="mt-5 font-display text-xl font-bold uppercase text-amber">
                Valores
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted">
                {VALUES_LIST.map((value) => (
                  <li key={value.title}>
                    <strong className="font-semibold text-ink">
                      {value.title}
                    </strong>{' '}
                    {value.description}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal>
          <SectionEyebrow label="Barbeiros" />
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight uppercase text-ink sm:text-5xl">
            Nossa <span className="text-amber">Equipe</span>
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Profissionais qualificados prontos para cuidar do seu visual.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {BARBERS.map((barber, index) => (
            <Reveal key={barber.id} delay={index * 0.08}>
              <article className="card-surface flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-amber/60 font-display text-xl font-bold text-amber"
                    >
                      {barber.initial}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-ink">
                        {barber.name}
                      </h3>
                      <p className="font-display text-xs font-semibold tracking-wider uppercase text-amber">
                        {barber.specialty}
                      </p>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    {barber.bio}
                  </p>
                </div>

                <div className="mt-6">
                  <a
                    href={barber.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline px-4 py-2 text-xs"
                  >
                    <MessageCircle className="h-4 w-4 text-amber" aria-hidden="true" />
                    <span>Agendar com {barber.name}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="overflow-hidden rounded-md border border-border bg-surface p-4">
              <img
                src="/images/logo-emblema.webp"
                alt="Emblema oficial da Barbearia Life Style"
                width={720}
                height={720}
                loading="lazy"
                className="aspect-square w-full rounded object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <SectionEyebrow label="Visite a gente" />
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight uppercase text-ink sm:text-5xl">
              Horário de <span className="text-amber">Funcionamento</span>
            </h2>

            <dl className="mt-6 divide-y divide-border border-y border-border">
              {OPENING_HOURS.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between py-3.5 text-sm sm:text-base"
                >
                  <dt className="text-muted">{item.day}</dt>
                  <dd
                    className={`font-display text-base font-bold uppercase sm:text-lg ${
                      item.hours === 'Fechado' ? 'text-muted' : 'text-ink'
                    }`}
                  >
                    {item.hours}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/contato" className="btn-primary px-6 py-2.5 text-xs">
                Agendar horário
              </Link>
              <a
                href={BARBERSHOP.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline px-5 py-2.5 text-xs"
              >
                <MapPin className="h-4 w-4 text-amber" aria-hidden="true" />
                <span>Ver no mapa</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="barber-stripe" aria-hidden="true" />
    </>
  )
}
