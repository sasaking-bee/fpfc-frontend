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
  { id: 2, name: "SonoSheet", image: "/img/artist/sonosheet.jpg", link: "https://sonosheet.ryzm.jp/" },
  { id: 3, name: "at field of school", image: "/img/artist/at-field-of-school.jpg", link: "https://twitter.com/atfield2003" },
  { id: 4, name: "CHINESE HOODIE", image: "/img/artist/chinese-hoodie.jpg", link: "https://chinesehoodie.ryzm.jp/" },
  { id: 5, name: "evony", image: "/img/artist/evony.jpg", link: "https://x.com/evony_band" },
  { id: 6, name: "mabuta", image: "/img/artist/mabuta.jpg", link: "https://mabuta.ryzm.jp/" },
  { id: 7, name: "MEGA X", image: "/img/artist/mega-x.jpg", link: "https://twitter.com/_MEGAX_" },
  { id: 8, name: "NINJA BOYZ", image: "/img/artist/ninja-boyz.jpg", link: "https://twitter.com/NINJABOYZ1992" },
  { id: 9, name: "Northrop", image: "/img/artist/northrop.jpg", link: "https://northrop.ryzm.jp/" },
  { id: 10, name: "Trash Of Acorn", image: "/img/artist/trash-of-acorn.jpg", link: "https://lit.link/trashofacorn" },
  { id: 11, name: "Vote for Pedro", image: "/img/artist/vote-for-pedro.jpg", link: "https://twitter.com/vote_for_pdr" },
  { id: 12, name: "without", image: "/img/artist/without.jpg", link: "https://twitter.com/without_2016" },
  { id: 13, name: "7th Jet Balloon", image: "/img/artist/7th-jet-balloon.jpg", link: "https://lit.link/7thjetballoon" },
  { id: 14, name: "THE あろーんず", image: "/img/artist/the-alones.jpg", link: "https://x.com/thealooonez" },
  { id: 15, name: "ザ ニンクス", image: "/img/artist/the-ninx.jpg", link: "https://lit.link/theninks" },
  { id: 16, name: "まなつ", image: "/img/artist/manatsu.jpg", link: "https://manatsu.jimdofree.com/" },
  { id: 17, name: "衝子にメアリーズ", image: "/img/artist/shouko-ni-marys.jpg", link: "https://lit.link/shoji2marys" },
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