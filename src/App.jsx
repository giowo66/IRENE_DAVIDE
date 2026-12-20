import EventDetails from './components/EventDetails'
import GiftRegistry from './components/GiftRegistry'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import RsvpForm from './components/RsvpForm'
import Timeline from './components/Timeline'
import { weddingData } from './data/weddingData'

export default function App() {
  const { couple, date, footer } = weddingData

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2C2C2C]">
      <Navbar />

      <main>
        <Hero />
        <EventDetails />
        <Timeline />
        <GiftRegistry />
        <RsvpForm />
      </main>

      <footer className="border-t border-[#5D7F8E]/12 bg-[#FAF8F5] px-5 py-14 text-center sm:px-8">
        <p className="font-serif text-2xl text-[#C87E66]">
          {couple.partnerOne} <span className="italic text-[#5D7F8E]">&amp;</span> {couple.partnerTwo}
        </p>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-[#5D7F8E]">
          {date.display} &middot; {couple.hashtag}
        </p>
        <p className="mx-auto mt-5 max-w-md text-sm text-[#595550]">
          {footer.message}
        </p>
        <p className="mt-3 text-[11px] text-[#595550]/65">
          {footer.note}
        </p>
      </footer>
    </div>
  )
}
