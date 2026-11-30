export type Interest = 'tapahtumat' | 'eloaitta' | 'juutila' | 'perinnetaidot' | 'historia'

export const interests: { id: Interest; label: string }[] = [
  { id: 'tapahtumat', label: 'Kesän tapahtumat Telkkämäellä' },
  { id: 'eloaitta', label: 'Eloaitan museotoiminta' },
  { id: 'juutila', label: 'Juutilan valimomuseo' },
  { id: 'perinnetaidot', label: 'Perinnetaidot, kuten perinneaidan teko' },
  { id: 'historia', label: 'Kaavin historia, esineet ja valokuvat' },
]

export interface JoinRequest {
  kind: 'jasenhakemus'
  name: string
  email: string
  phone: string
  street: string
  postalCode: string
  city: string
  interests: Interest[]
  message: string
  /** honeypot – must stay empty */
  website: string
}

export type Topic = 'juutila' | 'eloaitta' | 'tapahtumat' | 'lahjoitus' | 'muu'

export const topics: { id: Topic; label: string }[] = [
  { id: 'juutila', label: 'Tutustuminen Juutilan valimomuseoon' },
  { id: 'eloaitta', label: 'Eloaitta ja museovierailu' },
  { id: 'tapahtumat', label: 'Tapahtumat ja yhteistyö' },
  { id: 'lahjoitus', label: 'Esineet, valokuvat ja muistitieto' },
  { id: 'muu', label: 'Muu asia' },
]

export interface ContactRequest {
  kind: 'yhteydenotto'
  topic: Topic | ''
  name: string
  email: string
  phone: string
  date: string
  groupSize: string
  message: string
  website: string
}

export type AnyRequest = JoinRequest | ContactRequest

export type FieldErrors = Partial<Record<string, string>>

export interface SubmitResult {
  ok: boolean
  demo: boolean
  message: string
}

export interface FormAdapter {
  submit(data: AnyRequest): Promise<SubmitResult>
}

export const emptyJoin = (): JoinRequest => ({
  kind: 'jasenhakemus',
  name: '',
  email: '',
  phone: '',
  street: '',
  postalCode: '',
  city: '',
  interests: [],
  message: '',
  website: '',
})

export const emptyContact = (topic: Topic | '' = ''): ContactRequest => ({
  kind: 'yhteydenotto',
  topic,
  name: '',
  email: '',
  phone: '',
  date: '',
  groupSize: '',
  message: '',
  website: '',
})
