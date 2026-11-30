import generated from './photos.generated.json'
import sources from './photo-sources.json'

export type PhotoName = keyof typeof generated

export interface PhotoInfo {
  w: number
  h: number
  widths: number[]
  drawing?: boolean
}

export interface PhotoSource {
  id: string
  title: string
  year: string
  author: string
  license: string
  licenseUrl: string
  sourceUrl: string
  alt: string
}

export const photos = generated as Record<PhotoName, PhotoInfo>
export const photoSources = sources as PhotoSource[]
export const sourceOf = (name: PhotoName) => photoSources.find((s) => s.id === name)!

/** Short credit line, e.g. "Kuva: I. K. Inha / Museovirasto 1890, CC BY 4.0". */
export const creditOf = (name: PhotoName) => {
  const s = sourceOf(name)
  return `Kuva: ${s.author}${s.year ? ` ${s.year}` : ''}, ${s.license}`
}
