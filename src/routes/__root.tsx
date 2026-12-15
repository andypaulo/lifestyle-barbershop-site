import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import Lenis from 'lenis'
import { useEffect, type ReactNode } from 'react'
import { InteractiveBackground } from '../components/InteractiveBackground'
import { SessionIntro } from '../components/SessionIntro'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import appCss from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'page-type', content: 'place' },
      { name: 'site-kind', content: 'other' },
      { name: 'page-kind', content: 'place' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:site_name', content: 'Barbearia Life Style' },
    ],
    links: [
      { rel: 'icon', type: 'image/webp', href: '/images/logo-emblema.webp' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
    ],
  }),
  component: RootComponent,
})

function RootComponent() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <RootDocument>
      <InteractiveBackground />
      <SessionIntro />
      <div className="relative z-10 flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </RootDocument>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" data-type="place">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-bg text-ink antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
