import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'

const INTRO_KEY = 'lifestyle-intro-seen'

export function SessionIntro() {
  const reduced = useReducedMotion()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (reduced) return
    try {
      if (sessionStorage.getItem(INTRO_KEY)) return
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      return
    }

    setVisible(true)
    const timer = window.setTimeout(() => setVisible(false), 1200)
    return () => window.clearTimeout(timer)
  }, [reduced])

  const skip = () => setVisible(false)

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Boas-vindas à Barbearia Life Style"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0c0c0c] px-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <img
              src="/images/logo-emblema.webp"
              alt="Emblema Barbearia Life Style"
              width={84}
              height={84}
              className="h-20 w-20 rounded-full border border-amber/30 object-cover"
            />
            <p className="font-display text-2xl font-extrabold tracking-wider uppercase text-ink">
              Barbearia <span className="text-amber">Life Style</span>
            </p>
          </motion.div>

          <button
            type="button"
            onClick={skip}
            className="mt-8 rounded border border-border px-4 py-1.5 font-display text-xs font-semibold tracking-widest uppercase text-muted transition-colors hover:border-amber hover:text-ink"
          >
            Pular
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
