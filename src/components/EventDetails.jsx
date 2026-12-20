import { Clock, ExternalLink, MapPin, Waves, Wine } from 'lucide-react'
import { weddingData } from '../data/weddingData'

const eventIcons = {
  cerimonia: Waves,
  ricevimento: Wine,
}

export default function EventDetails() {
  const { events } = weddingData

  return (
    <section
      id="dettagli"
      className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        {/* Intestazione sezione */}
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D7F8E]">
            {events.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C2C2C] sm:text-4xl">
            {events.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#595550] sm:text-[15px]">
            {events.subtitle}
          </p>
        </div>

        {/* Due card: Cerimonia e Ricevimento */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {events.items.map((event) => {
            const Icon = eventIcons[event.id] || MapPin

            return (
              <article
                key={event.id}
                className="flex flex-col rounded-3xl border border-[#5D7F8E]/12 bg-white/85 p-7 shadow-[0_6px_30px_rgba(44,44,44,0.035)] transition-transform duration-300 hover:-translate-y-0.5 sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF0F2] text-[#486673]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EAE5]/80 px-3.5 py-1.5 text-xs font-medium text-[#A65E48] ring-1 ring-[#C87E66]/20">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
                    {event.time}
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D7F8E]">
                  {event.type}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#2C2C2C]">
                  {event.venue}
                </h3>

                <div className="mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#595550]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C87E66]" strokeWidth={1.7} />
                  <span>{event.address}</span>
                </div>

                {event.note && (
                  <p className="mt-4 border-t border-[#2C2C2C]/8 pt-4 text-xs leading-relaxed text-[#595550]">
                    {event.note}
                  </p>
                )}

                <div className="mt-6 pt-2 md:mt-auto">
                  <a
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5D7F8E]/40 bg-transparent px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#486673] transition-all hover:border-[#5D7F8E] hover:bg-[#5D7F8E] hover:text-white active:scale-[0.98]"
                  >
                    {events.mapButtonLabel}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
