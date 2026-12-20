import { useState, useRef, useEffect } from 'react'
import { Check, Compass, Copy } from 'lucide-react'
import { weddingData } from '../data/weddingData'

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  // Fallback per browser/webview senza Clipboard API
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

export default function GiftRegistry() {
  const { gift } = weddingData
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const handleCopyIban = async () => {
    const cleanIban = gift.iban.replace(/\s+/g, '')
    try {
      await copyTextToClipboard(cleanIban)
      setCopied(true)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => setCopied(false), 2600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="regalo"
      className="scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-xl">
        <div className="rounded-3xl border border-[#5D7F8E]/18 bg-white/85 p-7 text-center shadow-[0_6px_30px_rgba(44,44,44,0.035)] sm:p-10">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF0F2] text-[#486673]">
            <Compass className="h-5 w-5" strokeWidth={1.6} />
          </span>

          <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D7F8E]">
            {gift.eyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#2C2C2C] sm:text-4xl">
            {gift.title}
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#595550] sm:text-[15px]">
            {gift.description}
          </p>

          {/* Box coordinate bancarie */}
          <div className="mt-8 space-y-4 rounded-2xl border border-[#5D7F8E]/12 bg-[#FAF8F5] p-5 text-left sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#5D7F8E]">
                  {gift.accountHolderLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-[#2C2C2C]">
                  {gift.accountHolder}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#5D7F8E]">
                  {gift.bankLabel}
                </p>
                <p className="mt-1 text-sm text-[#2C2C2C]">
                  {gift.bankName}
                </p>
              </div>
            </div>

            <div className="border-t border-[#2C2C2C]/8 pt-3.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#5D7F8E]">
                {gift.ibanLabel}
              </p>
              <p className="mt-1 break-all font-mono text-sm tracking-wider text-[#2C2C2C] sm:text-[15px]">
                {gift.iban}
              </p>
            </div>

            <div className="border-t border-[#2C2C2C]/8 pt-3.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#5D7F8E]">
                {gift.reasonLabel}
              </p>
              <p className="mt-1 text-sm text-[#2C2C2C]">
                {gift.reason}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyIban}
              className={`mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-all active:scale-[0.98] ${
                copied
                  ? 'bg-[#486673] text-white'
                  : 'bg-[#5D7F8E] text-white hover:bg-[#486673]'
              }`}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  {gift.copiedButton}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.8} />
                  {gift.copyButton}
                </>
              )}
            </button>
          </div>

          {gift.note && (
            <p className="mt-4 text-[11px] leading-relaxed text-[#595550]/80">
              {gift.note}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
