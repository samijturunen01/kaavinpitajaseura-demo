import type { CSSProperties } from 'react'
import { creditOf, photos, sourceOf, type PhotoName } from '../../data/photos'
import { asset } from '../../lib/asset'

interface Props {
  name: PhotoName
  sizes: string
  alt?: string
  className?: string
  imgClassName?: string
  priority?: boolean
  style?: CSSProperties
  imgStyle?: CSSProperties
}

const srcSetOf = (name: PhotoName) =>
  photos[name].widths.map((w) => `${asset(`images/${name}-${w}.webp`)} ${w}w`).join(', ')

/** Responsive WebP photo with intrinsic size (no layout shift). Alt text defaults to the source manifest. */
export function Photo({ name, sizes, alt, className, imgClassName, priority, style, imgStyle }: Props) {
  const p = photos[name]
  const mid = p.widths.find((w) => w >= 800) ?? p.widths[p.widths.length - 1]
  return (
    <img
      src={asset(`images/${name}-${mid}.webp`)}
      srcSet={srcSetOf(name)}
      sizes={sizes}
      alt={alt ?? sourceOf(name).alt}
      width={p.w}
      height={p.h}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={`${className ?? ''} ${imgClassName ?? ''}`}
      style={{ ...style, ...imgStyle }}
    />
  )
}

/** Small credit line required by the CC licences. */
export function Credit({ name, className }: { name: PhotoName; className?: string }) {
  const s = sourceOf(name)
  return (
    <span className={className}>
      {s.title}. <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-1 underline-offset-2 hover:decoration-2">
        {creditOf(name).replace(/^Kuva: /, 'Kuva: ')}
      </a>
    </span>
  )
}

/** Samuli Paulaharju's 1907 ink drawings, paper removed – sits on any light surface. */
export function Drawing({ name, className, sizes = '(min-width: 1024px) 420px, 80vw' }: { name: PhotoName; className?: string; sizes?: string }) {
  const p = photos[name]
  return (
    <img
      src={asset(`images/${name}-${p.widths[0]}.webp`)}
      srcSet={p.widths.map((w) => `${asset(`images/${name}-${w}.webp`)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={sourceOf(name).alt}
      width={p.w}
      height={p.h}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
