export type TicketStatus = 'sale' | 'soldout' | 'soon'

export interface Artist {
  id: number
  name: string
  image: string
  link: string
}

export interface FaqItem {
  q: string
  a: string
}

export interface Ticket {
  id: number
  name: string
  price: number
  note: string
  status: TicketStatus
  link: string
}

export interface Playguide {
  name: string
  url: string
}

const FESTIVAL_INFO = {
  NAME: "FUCKIN' PUNK FAN CLUB",
  DATE: "2026.08.01",
  LOCATION: "HILLVALLEY STUDIO Shinjuku, Tokyo",
} as const

const ARTISTS_DATA: Artist[] = [
  { id: 1, name: "either", image: "/img/artist/either.jpg", link: "https://eitherband.net" },
  { id: 2, name: "SonoSheet", image: "/img/artist/sonosheet.PNG", link: "https://sonosheet.ryzm.jp/" },
]

const FAQS_DATA: FaqItem[] = [
  { 
    q: "再入場は可能ですか？", 
    a: "リストバンドを着用している限り、開場から終演までいつでも再入場可能です。ただし再入場時にはドリンク代が必要です。" 
  },
]

const TICKETS_DATA: Ticket[] = [
  {
    id: 1,
    name: "通常TICKET",
    price: 3000,
    note: "入場時別途ドリンク代(+600円)必要",
    status: 'sale',
    link: "mailto:fuuuuuckinpunk@gmail.com?subject=[2026/08/01]通常チケット予約"
  },
  {
    id: 2,
    name: "U-22 TICKET",
    price: 1500,
    note: "入場時別途ドリンク代(+600円)必要",
    status: 'sale',
    link: "mailto:fuuuuuckinpunk@gmail.com?subject=[2026/08/01]U-22チケット予約"
  },
]

const PLAYGUIDES_DATA: Playguide[] = [
  // { name: 'TIGET', url: 'https://tiget.net' },
  { name: 'チケット取り置き', url: 'mailto:fuuuuuckinpunk@gmail.com' },
]

export const useFestivalData = () => {
  const artists = ref(ARTISTS_DATA)
  const faqs = ref(FAQS_DATA)
  const tickets = ref(TICKETS_DATA)
  const playguides = ref(PLAYGUIDES_DATA)

  return {
    FESTIVAL_NAME: FESTIVAL_INFO.NAME,
    FESTIVAL_DATE: FESTIVAL_INFO.DATE,
    LOCATION_NAME: FESTIVAL_INFO.LOCATION,
    artists,
    faqs,
    tickets,
    playguides
  }
}