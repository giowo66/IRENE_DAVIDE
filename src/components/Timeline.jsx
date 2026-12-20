import { Heart, Music, Sunset, Utensils } from 'lucide-react'
import { weddingData } from '../data/weddingData'

const stepIcons = {
  rings: Heart,
  sunset: Sunset,
  utensils: Utensils,
  music: Music,
}

export default function Timeline() {
  const { timeline } = weddingData

  return (
    <section
      id="programma"
      className="scroll-mt-20 bg-[#F3EFE8]/60 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-2xl">
        {/* Intestazione sezione */}
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D7F8E]">
            {timeline.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C2C2C] sm:text-4xl">
            {timeline.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#595550] sm:text-[15px]">
            {timeline.subtitle}
          </p>
        </div>

        {/* Timeline verticale */}
        <ol className="relative mt-14 space-y-9 before:absolute before:bottom-4 before:left-[23px] before:top-4 before:w-px before:bg-[#5D7F8E]/30 sm:before:left-1/2 sm:before:-translate-x-px">
          {timeline.steps.map((step, index) => {
            const Icon = stepIcons[step.icon] || Heart
            const isLeft = index % 2 === 0

            return (
              <li
                key={`${step.time}-${step.title}`}
                className="relative pl-16 sm:grid sm:grid-cols-2 sm:items-center sm:gap-10 sm:pl-0"
              >
                {/* Nodo centrale con icona */}
                <div className="absolute left-0 top-0.5 flex h-12 w-12 items-center justify-center rounded-full border border-[#5D7F8E]/35 bg-[#FAF8F5] text-[#C87E66] shadow-[0_2px_10px_rgba(44,44,44,0.05)] sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>

                {/* Contenuto alternato su schermi medi/grandi */}
                <div
                  className={`rounded-2xl border border-[#5D7F8E]/10 bg-white/85 p-5 shadow-[0_4px_20px_rgba(44,44,44,0.025)] sm:p-6 ${
                    isLeft ? 'sm:col-start-1 sm:text-right' : 'sm:col-start-2 sm:text-left'
                  }`}
                >
                  <span className="inline-block text-xs font-semibold tabular-nums tracking-[0.14em] text-[#5D7F8E]">
                    {step.time}
                  </span>
                  <h3 className="mt-1 font-serif text-xl font-normal text-[#2C2C2C]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#595550]">
                    {step.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
