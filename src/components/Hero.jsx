import { useState, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import canoeIllustration from '../assets/irene-davide-canoa.jpg'
import { weddingData } from '../data/weddingData'

function getTimeRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now()
  if (diff <= 0 || Number.isNaN(diff)) {
    return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    finished: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

export default function Hero() {
  const { couple, date, hero } = weddingData
  const [timeLeft, setTimeLeft] = useState(() => getTimeRemaining(date.iso))

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining(date.iso))
    }, 1000)
    return () => clearInterval(timer)
  }, [date.iso])

  const countdownItems = [
    { value: timeLeft.days, label: hero.countdownLabels.days },
    { value: String(timeLeft.hours).padStart(2, '0'), label: hero.countdownLabels.hours },
    { value: String(timeLeft.minutes).padStart(2, '0'), label: hero.countdownLabels.minutes },
    { value: String(timeLeft.seconds).padStart(2, '0'), label: hero.countdownLabels.seconds },
  ]

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-14 pt-20 text-center sm:px-8"
    >
      {/* Delicati accenti di sfondo ispirati al tramonto e al mare della Costa Verde */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#5D7F8E]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-12 h-72 w-72 rounded-full bg-[#C87E66]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-2xl">
        <p className="animate-fade-up text-[11px] font-medium uppercase tracking-[0.26em] text-[#5D7F8E] sm:text-xs">
          {hero.eyebrow}
        </p>

        {/* Nomi degli sposi */}
        <h1 className="animate-fade-up mt-3 font-serif text-5xl font-normal leading-[1.06] tracking-tight text-[#C87E66] sm:text-7xl">
          <span>{couple.partnerOne}</span>
          <span className="mx-3 inline-block font-serif italic text-[#5D7F8E] sm:mx-4">&amp;</span>
          <span>{couple.partnerTwo}</span>
        </h1>

        {/* Illustrazione ad acquerello tratta dall'invito */}
        <div className="animate-fade-up-delay mx-auto -mt-1 max-w-[340px] sm:max-w-[420px]">
          <img
            src={canoeIllustration}
            alt={hero.imageAlt}
            className="watercolor-blend mx-auto h-auto w-full select-none object-contain"
          />
        </div>

        {/* Blocco data ispirato alla grafica dell'invito */}
        <div className="animate-fade-up-delay mx-auto mt-1 max-w-md">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="flex-1 border-y border-[#5D7F8E]/35 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D7F8E] sm:text-xs">
              {date.weekday}
            </span>
            <div className="shrink-0 px-1 text-center">
              <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#5D7F8E] sm:text-[11px]">
                Giugno
              </span>
              <span className="block font-serif text-4xl font-normal leading-none text-[#C87E66] sm:text-5xl">
                26
              </span>
              <span className="mt-1 block text-[11px] tracking-[0.22em] text-[#595550]">
                2027
              </span>
            </div>
            <span className="flex-1 border-y border-[#5D7F8E]/35 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D7F8E] sm:text-xs">
              {date.time}
            </span>
          </div>

          <p className="mt-4 text-xs font-medium uppercase tracking-[0.22em] text-[#2C2C2C]">
            {date.location}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5D7F8E]">
            {date.city}
          </p>
        </div>

        {/* Frase di benvenuto */}
        <p className="animate-fade-up-delay mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#595550] sm:text-[15px]">
          {hero.welcomeMessage}
        </p>

        {/* Divisore onda minimale */}
        <div className="animate-fade-up-delay-2 mx-auto my-6 flex items-center justify-center text-[#5D7F8E]/50">
          <svg
            aria-hidden="true"
            viewBox="0 0 80 12"
            className="h-3 w-20 fill-none stroke-current"
            strokeWidth="1.2"
            strokeLinecap="round"
          >
            <path d="M2 6c6-5 12 5 18 0s12-5 18 0 12 5 18 0 12-5 18 0" />
          </svg>
        </div>

        {/* Countdown in tempo reale */}
        <div className="animate-fade-up-delay-2 mx-auto max-w-md">
          {timeLeft.finished ? (
            <p className="rounded-2xl border border-[#5D7F8E]/25 bg-white/70 px-6 py-4 font-serif text-lg italic text-[#486673] backdrop-blur-sm">
              {hero.countdownLabels.passed}
            </p>
          ) : (
            <div
              role="timer"
              aria-live="off"
              className="grid grid-cols-4 gap-2.5 sm:gap-4"
            >
              {countdownItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#5D7F8E]/12 bg-white/80 px-2 py-3.5 shadow-[0_2px_16px_rgba(44,44,44,0.03)] backdrop-blur-sm sm:py-4"
                >
                  <span className="block font-serif text-2xl font-medium tabular-nums text-[#2C2C2C] sm:text-3xl">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.14em] text-[#5D7F8E] sm:text-[11px]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Call to action */}
        <div className="animate-fade-up-delay-2 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#rsvp"
            className="w-full rounded-full bg-[#5D7F8E] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white shadow-[0_4px_14px_rgba(93,127,142,0.28)] transition-all hover:bg-[#486673] active:scale-[0.98] sm:w-auto"
          >
            {hero.ctaPrimary}
          </a>
          <a
            href="#dettagli"
            className="w-full rounded-full border border-[#5D7F8E]/30 bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#2C2C2C] transition-colors hover:border-[#C87E66] hover:text-[#C87E66] sm:w-auto"
          >
            {hero.ctaSecondary}
          </a>
        </div>
      </div>

      {/* Indicatore di scorrimento */}
      <a
        href="#dettagli"
        aria-label="Scorri ai dettagli"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[#5D7F8E]/70 transition-colors hover:text-[#C87E66]"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" strokeWidth={1.5} />
      </a>
    </section>
  )
}
