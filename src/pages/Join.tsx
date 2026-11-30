import { Mail, Phone } from 'lucide-react'
import { Key } from '../components/brand/Keys'
import { JoinForm } from '../components/forms/JoinForm'
import { FaqList } from '../components/ui/Blocks'
import { Drawing } from '../components/ui/Photo'
import { membershipFaq } from '../data/faq'
import { site } from '../data/site'
import { track } from '../lib/analytics'

const steps = [
  { title: 'Täytä hakemus', text: 'Nimi, kotikunta ja yksi yhteystieto riittävät.' },
  { title: 'Maksa jäsenmaksu', text: `${site.membership.feeEur} € seuran tilille ${site.membership.iban}.` },
  { title: 'Olet mukana', text: 'Tervetuloa vaalimaan Eloaittaa, Juutilaa ja Telkkämäen kesää.' },
]

/** Who to ask about membership – beside the form on desktop, after it on mobile. */
function AskBox({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-[20px] border border-line p-6 ${className}`}>
      <p className="font-bold">Kysyttävää jäsenyydestä?</p>
      <p className="mt-1 text-ink-2">
        {site.chair.role} {site.chair.name}
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={site.chair.phone.href} className="btn btn-ghost btn-sm" onClick={() => track('phone_click', { location: 'join' })}>
          <Phone className="size-4" aria-hidden="true" />
          {site.chair.phone.display}
        </a>
        <a href={site.chair.email.href} className="btn btn-ghost btn-sm" onClick={() => track('email_click', { location: 'join' })}>
          <Mail className="size-4" aria-hidden="true" />
          Sähköposti
        </a>
      </div>
    </div>
  )
}

export function Join() {
  return (
    <>
      <section className="paper-grain border-b border-line" aria-labelledby="liity-otsikko">
        <div className="wrap grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-24 lg:pt-16">
          <div className="lg:col-span-5">
            <p className="label eyebrow">Jäseneksi</p>
            <h1 id="liity-otsikko" className="display mt-5 text-[clamp(2.4rem,1.6rem+3.4vw,4.4rem)]">
              Liity jäseneksi – <em>{site.membership.feeEur} € vuodessa.</em>
            </h1>
            <p className="lead mt-6">
              Jäsenyys on pieni teko, jolla on pitkä kaari: se pitää Kaavin kotiseutumuseon, Juutilan valimomuseon ja Telkkämäen kesätapahtumat elossa.
            </p>

            <ol className="mt-10 grid gap-6">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="display grid size-11 flex-none place-items-center rounded-full border-2 border-puna text-xl text-puna">{i + 1}</span>
                  <span>
                    <strong className="block text-[1.08rem]">{s.title}</strong>
                    <span className="text-ink-2">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>

            <AskBox className="mt-10 hidden lg:block" />
            <div className="mt-10 hidden items-center gap-3 text-puna/70 lg:flex" aria-hidden="true">
              <Key kind="vilja" className="w-20" />
              <Key kind="vaski" className="w-20" />
              <Key kind="kaski" className="w-20" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-line bg-[#fbf8f1] p-5 shadow-[0_40px_70px_-50px_rgb(29_25_21/0.6)] sm:p-8 lg:p-10">
              <h2 className="display text-[1.9rem]">Liittymislomake</h2>
              <p className="mt-2 text-sm text-ink-3">
                Pakolliset kentät on merkitty tähdellä (<span className="text-puna">*</span>).
              </p>
              <div className="mt-8">
                <JoinForm />
              </div>
            </div>
            <AskBox className="mt-8 lg:hidden" />
          </div>
        </div>
      </section>

      <section className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20" aria-labelledby="jasen-ukk">
        <div className="lg:col-span-4">
          <p className="label eyebrow">Kysyttyä</p>
          <h2 id="jasen-ukk" className="display mt-4 text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">
            Jäsenyys lyhyesti
          </h2>
          <Drawing name="paulaharju-uuni" className="mt-10 hidden w-4/5 opacity-75 lg:block" sizes="320px" />
        </div>
        <div className="lg:col-span-8">
          <FaqList items={membershipFaq} idPrefix="jasen" />
        </div>
      </section>
    </>
  )
}
