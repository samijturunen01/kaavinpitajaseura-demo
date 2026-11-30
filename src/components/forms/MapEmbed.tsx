import { useState } from 'react'
import { ExternalLink, MapPin } from 'lucide-react'
import { Key } from '../brand/Keys'
import { placeById } from '../../data/places'
import { track } from '../../lib/analytics'

const eloaitta = placeById('eloaitta')
const EMBED = `https://www.google.com/maps?q=${encodeURIComponent('Eloaitta, Kaavintie 7, 73600 Kaavi')}&z=15&output=embed`

/**
 * Privacy-conscious Google Maps embed for Eloaitta (Kaavintie 7) – the association's own,
 * public museum building. Nothing loads from Google until the visitor asks; no API key needed.
 */
export function MapEmbed() {
  const [load, setLoad] = useState(false)
  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-paper-2">
      <div className="relative aspect-[4/3] sm:aspect-[16/9]">
        {load ? (
          <iframe
            title="Kartta: Kotiseutumuseo Eloaitta, Kaavintie 7, Kaavi"
            src={EMBED}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-4">
            <svg className="absolute inset-0 h-full w-full text-ink/15" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M-10 ${12 + i * 9} C 30 ${4 + i * 9}, 60 ${22 + i * 8}, 90 ${12 + i * 9} S 150 ${2 + i * 10}, 175 ${14 + i * 9}`} fill="none" stroke="currentColor" strokeWidth="0.4" />
              ))}
            </svg>
            <div className="relative max-w-sm rounded-[20px] bg-paper p-6 text-center shadow-[0_24px_50px_-30px_rgb(29_25_21/0.5)]">
              <Key kind="vilja" className="mx-auto w-20 text-puna" />
              <p className="mt-3 font-display text-xl">{eloaitta.name}</p>
              <p className="mt-1 text-ink-2">
                {eloaitta.address.street}, {eloaitta.address.postal}
              </p>
              <p className="mt-3 text-sm text-ink-3">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
              <button
                type="button"
                className="btn btn-primary btn-sm mt-5"
                onClick={() => {
                  setLoad(true)
                  track('map_load')
                }}
              >
                <MapPin className="size-4" aria-hidden="true" />
                Näytä kartta
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-3 border-t border-line bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[0.95rem] text-ink-2">
          <strong className="text-ink">Eloaitta:</strong> {eloaitta.address.street}, {eloaitta.address.postal}
        </p>
        <a
          href={eloaitta.address.maps}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-sm self-start sm:self-auto"
          onClick={() => track('directions_click', { location: 'contact_map', place: 'eloaitta' })}
        >
          Avaa Google Mapsissa
          <ExternalLink className="size-4" aria-hidden="true" />
          <span className="sr-only">(avautuu uuteen välilehteen)</span>
        </a>
      </div>
    </div>
  )
}
