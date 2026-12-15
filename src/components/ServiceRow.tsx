import type { ServiceItem } from '../data/barbershop'

export function ServiceRow({ item }: { item: ServiceItem }) {
  return (
    <li className="flex items-baseline gap-3 py-2.5 text-sm sm:text-base">
      <span className="font-medium text-ink">{item.name}</span>
      <span
        aria-hidden="true"
        className="flex-1 border-b border-dotted border-white/15"
      />
      <span className="font-display text-base font-bold tracking-wide text-amber sm:text-lg">
        {item.price}
      </span>
    </li>
  )
}
