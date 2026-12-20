import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { weddingData } from '../data/weddingData'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#5D7F8E]/15 shadow-[0_1px_12px_rgba(44,44,44,0.04)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Navigazione principale"
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#top"
          onClick={handleLinkClick}
          className="font-serif text-lg tracking-wide text-[#2C2C2C] transition-colors hover:text-[#C87E66]"
        >
          {weddingData.couple.monogram}
        </a>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-7 sm:flex">
          {weddingData.navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-xs font-medium uppercase tracking-[0.16em] text-[#595550] transition-colors hover:text-[#5D7F8E]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Pulsante menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Chiudi menu' : 'Apri menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#2C2C2C] transition-colors hover:bg-[#5D7F8E]/10 sm:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
        </button>
      </nav>

      {/* Menu a tendina mobile */}
      {menuOpen && (
        <div className="border-t border-[#5D7F8E]/12 bg-[#FAF8F5] px-5 pb-5 pt-2 sm:hidden">
          <ul className="flex flex-col divide-y divide-[#2C2C2C]/6">
            {weddingData.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="block py-3.5 text-center text-xs font-medium uppercase tracking-[0.18em] text-[#2C2C2C] transition-colors active:text-[#5D7F8E]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
