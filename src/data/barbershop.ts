export interface ServiceItem {
  name: string
  price: string
}

export interface Barber {
  id: 'lucas' | 'thiago'
  initial: string
  name: string
  specialty: string
  shortSpecialty: string
  bio: string
  phoneDisplay: string
  whatsappUrl: string
}

const WHATSAPP_MESSAGE = encodeURIComponent(
  'Olá! Gostaria de agendar um horário na Barbearia Life Style.',
)

export const BARBERSHOP = {
  name: 'Barbearia Life Style',
  city: 'Itaquaquecetuba · SP',
  tagline:
    'Onde estilo encontra tradição. Experiência profissional que transforma seu visual.',
  footerSummary:
    'Estilo, qualidade e atenção em cada detalhe. Nosso objetivo é oferecer o melhor cuidado para o seu visual.',
  addressLine1: 'Estrada Sargento Acácio dos Reis, nº 51',
  addressLine2: 'Souza Campos, Itaquaquecetuba — SP',
  addressCompact: 'Estrada Sargento Acácio dos Reis, nº 51, Souza Campos',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Estrada%20Sargento%20Ac%C3%A1cio%20dos%20Reis%2C%2051%20Souza%20Campos%2C%20Itaquaquecetuba',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Estrada+Sargento+Acacio+dos+Reis,+51,+Souza+Campos,+Itaquaquecetuba,+SP&t=&z=16&ie=UTF8&iwloc=&output=embed',
  instagramHandle: '@barbearia_lifestyle_1',
  instagramUrl: 'https://www.instagram.com/barbearia_lifestyle_1/',
  cnpj: '36.332.051/0001-68',
  hoursSummary: 'Terça a domingo, com horário estendido aos sábados',
} as const

export const OPENING_HOURS = [
  { day: 'Segunda-feira', hours: 'Fechado' },
  { day: 'Terça a sexta-feira', hours: '9h às 19h' },
  { day: 'Sábado', hours: '7h30 às 19h30' },
  { day: 'Domingo', hours: '7h30 às 12h' },
] as const

export const CORTES_E_BARBA: ServiceItem[] = [
  { name: 'Corte adulto', price: 'R$ 40,00' },
  { name: 'Corte + penteado', price: 'R$ 60,00' },
  { name: 'Corte de criança', price: 'R$ 35,00' },
  { name: 'Barba', price: 'R$ 20,00' },
  { name: 'Pezinho', price: 'R$ 15,00' },
  { name: 'Sobrancelha', price: 'R$ 10,00' },
  { name: 'Penteado', price: 'R$ 25,00' },
  { name: 'Bigode', price: 'R$ 10,00' },
]

export const QUIMICA: ServiceItem[] = [
  { name: 'Alisante', price: 'R$ 25,00' },
  { name: 'Pigmentação', price: 'R$ 30,00' },
  { name: 'Luzes', price: 'R$ 60,00' },
  { name: 'Nevou', price: 'R$ 70,00' },
  { name: 'Botox', price: 'R$ 70,00' },
  { name: 'Progressiva', price: 'R$ 90,00' },
]

export const BARBERS: Barber[] = [
  {
    id: 'lucas',
    initial: 'L',
    name: 'Lucas',
    specialty: 'Degradês e cortes modernos',
    shortSpecialty: 'Degradês e cortes modernos.',
    bio: 'Apaixonado pelo universo da barbearia, Lucas domina com excelência cortes degradê, mid fade, low fade, desenhados e estilos contemporâneos.',
    phoneDisplay: '(11) 95912-8063',
    whatsappUrl: `https://wa.me/5511959128063?text=${WHATSAPP_MESSAGE}`,
  },
  {
    id: 'thiago',
    initial: 'T',
    name: 'Thiago',
    specialty: 'Cortes clássicos e tradicionais',
    shortSpecialty: 'Cortes clássicos e tradicionais.',
    bio: 'Thiago domina os cortes tradicionais, como social, executivo e militar. Preza pela precisão e pela limpeza das linhas, garantindo um visual elegante, organizado e atemporal.',
    phoneDisplay: '(11) 97776-5987',
    whatsappUrl: `https://wa.me/5511977765987?text=${WHATSAPP_MESSAGE}`,
  },
]

export const VALUES_LIST = [
  {
    title: 'Respeito ao cliente.',
    description: 'Cada pessoa é tratada com atenção, cuidado e profissionalismo.',
  },
  {
    title: 'Qualidade em primeiro lugar.',
    description: 'Dedicação para garantir resultados impecáveis.',
  },
  {
    title: 'Evolução contínua.',
    description: 'Novas técnicas, tendências e aprimoramento constante.',
  },
  {
    title: 'Ambiente acolhedor.',
    description: 'Um espaço confortável, seguro e descontraído para todos.',
  },
] as const
