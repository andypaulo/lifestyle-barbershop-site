import { describe, expect, it } from 'vitest'
import {
  BARBERS,
  CORTES_E_BARBA,
  OPENING_HOURS,
  QUIMICA,
} from '../data/barbershop'

describe('dados da barbearia', () => {
  it('possui serviços de corte/barba e química com preços', () => {
    expect(CORTES_E_BARBA.length).toBeGreaterThan(0)
    expect(QUIMICA.length).toBeGreaterThan(0)
    for (const item of [...CORTES_E_BARBA, ...QUIMICA]) {
      expect(item.name).toBeTruthy()
      expect(item.price).toMatch(/^R\$ \d+,\d{2}$/)
    }
  })

  it('possui barbeiros com links de WhatsApp válidos', () => {
    expect(BARBERS).toHaveLength(2)
    for (const barber of BARBERS) {
      expect(barber.whatsappUrl).toMatch(/^https:\/\/wa\.me\/55/)
    }
  })

  it('possui horários de funcionamento configurados', () => {
    expect(OPENING_HOURS).toHaveLength(4)
  })
})
