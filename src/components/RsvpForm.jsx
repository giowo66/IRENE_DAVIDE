import { useState } from 'react'
import { CheckCircle2, HeartHandshake, Minus, Plus, Send } from 'lucide-react'
import { weddingData } from '../data/weddingData'

const initialForm = {
  fullName: '',
  attendance: '',
  guests: 1,
  allergies: '',
}

export default function RsvpForm() {
  const { rsvp } = weddingData
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submittedData, setSubmittedData] = useState(null)

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }))
    }
  }

  const handleGuestStep = (delta) => {
    setFormData((prev) => {
      const next = Math.min(10, Math.max(1, Number(prev.guests || 1) + delta))
      return { ...prev, guests: next }
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = {}
    if (!formData.fullName.trim()) {
      nextErrors.fullName = rsvp.validation.fullNameRequired
    }
    if (!formData.attendance) {
      nextErrors.attendance = rsvp.validation.attendanceRequired
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setSubmittedData({
      fullName: formData.fullName.trim(),
      attendance: formData.attendance,
      guests: formData.attendance === 'yes' ? Number(formData.guests) : 0,
      allergies: formData.attendance === 'yes' ? formData.allergies.trim() : '',
    })
  }

  const handleReset = () => {
    setFormData(initialForm)
    setErrors({})
    setSubmittedData(null)
  }

  return (
    <section
      id="rsvp"
      className="scroll-mt-20 bg-[#F3EFE8]/60 px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-xl">
        {/* Intestazione sezione */}
        <div className="mx-auto max-w-md text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D7F8E]">
            {rsvp.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2C2C2C] sm:text-4xl">
            {rsvp.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#595550] sm:text-[15px]">
            {rsvp.subtitle}
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-[#5D7F8E]/12 bg-white/90 p-6 shadow-[0_6px_30px_rgba(44,44,44,0.04)] sm:p-9">
          {submittedData ? (
            /* Messaggio di conferma locale */
            <div className="py-4 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF0F2] text-[#486673]">
                {submittedData.attendance === 'yes' ? (
                  <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} />
                ) : (
                  <HeartHandshake className="h-7 w-7" strokeWidth={1.6} />
                )}
              </span>

              <h3 className="mt-5 font-serif text-2xl font-normal text-[#2C2C2C]">
                {submittedData.attendance === 'yes'
                  ? rsvp.confirmation.attendingTitle
                  : rsvp.confirmation.decliningTitle}
              </h3>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[#595550]">
                {submittedData.attendance === 'yes'
                  ? rsvp.confirmation.attendingMessage
                  : rsvp.confirmation.decliningMessage}
              </p>

              {/* Riepilogo della risposta inserita */}
              <dl className="mt-6 space-y-2.5 rounded-2xl border border-[#5D7F8E]/12 bg-[#FAF8F5] p-5 text-left text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#595550]">Nome</dt>
                  <dd className="text-right font-medium text-[#2C2C2C]">{submittedData.fullName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#595550]">Presenza</dt>
                  <dd className="font-medium text-[#486673]">
                    {submittedData.attendance === 'yes' ? rsvp.labels.yesOption : rsvp.labels.noOption}
                  </dd>
                </div>
                {submittedData.attendance === 'yes' && (
                  <>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#595550]">Ospiti</dt>
                      <dd className="font-medium text-[#2C2C2C]">{submittedData.guests}</dd>
                    </div>
                    {submittedData.allergies && (
                      <div className="flex justify-between gap-4 border-t border-[#2C2C2C]/8 pt-2.5">
                        <dt className="text-[#595550]">Allergie</dt>
                        <dd className="max-w-[60%] text-right text-[#2C2C2C]">
                          {submittedData.allergies}
                        </dd>
                      </div>
                    )}
                  </>
                )}
              </dl>

              <p className="mt-4 text-[11px] text-[#595550]/80">
                {rsvp.confirmation.localNotice}
              </p>

              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center rounded-full border border-[#5D7F8E]/40 px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#486673] transition-colors hover:border-[#5D7F8E] hover:bg-[#EAF0F2]"
              >
                {rsvp.confirmation.resetButton}
              </button>
            </div>
          ) : (
            /* Form di conferma presenza */
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Nome e Cognome */}
              <div>
                <label
                  htmlFor="rsvp-fullName"
                  className="block text-xs font-medium uppercase tracking-[0.14em] text-[#2C2C2C]"
                >
                  {rsvp.labels.fullName}
                </label>
                <input
                  id="rsvp-fullName"
                  type="text"
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder={rsvp.labels.fullNamePlaceholder}
                  className={`mt-2 w-full rounded-xl border bg-[#FAF8F5] px-4 py-3.5 text-sm text-[#2C2C2C] placeholder:text-[#595550]/50 transition-colors focus:border-[#5D7F8E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5D7F8E]/20 ${
                    errors.fullName ? 'border-rose-400' : 'border-[#2C2C2C]/12'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.fullName}</p>
                )}
              </div>

              {/* Partecipazione Sì / No */}
              <fieldset>
                <legend className="block text-xs font-medium uppercase tracking-[0.14em] text-[#2C2C2C]">
                  {rsvp.labels.attendance}
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  {[
                    { value: 'yes', label: rsvp.labels.yesOption },
                    { value: 'no', label: rsvp.labels.noOption },
                  ].map((option) => {
                    const selected = formData.attendance === option.value
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleChange('attendance', option.value)}
                        className={`rounded-xl border px-4 py-3.5 text-sm font-medium transition-all ${
                          selected
                            ? 'border-[#5D7F8E] bg-[#5D7F8E] text-white shadow-[0_2px_10px_rgba(93,127,142,0.28)]'
                            : 'border-[#2C2C2C]/12 bg-[#FAF8F5] text-[#2C2C2C] hover:border-[#5D7F8E]/50'
                        }`}
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
                {errors.attendance && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.attendance}</p>
                )}
              </fieldset>

              {/* Numero ospiti e allergie (mostrati se partecipa o prima della scelta) */}
              {formData.attendance !== 'no' && (
                <>
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#2C2C2C]"
                    >
                      {rsvp.labels.guests}
                    </label>
                    <div className="mt-2 flex items-center justify-between rounded-xl border border-[#2C2C2C]/12 bg-[#FAF8F5] p-1.5">
                      <button
                        type="button"
                        onClick={() => handleGuestStep(-1)}
                        disabled={formData.guests <= 1}
                        aria-label="Riduci numero ospiti"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2C] transition-colors hover:bg-white disabled:opacity-35"
                      >
                        <Minus className="h-4 w-4" strokeWidth={1.8} />
                      </button>
                      <input
                        id="rsvp-guests"
                        type="number"
                        min={1}
                        max={10}
                        value={formData.guests}
                        onChange={(e) => {
                          const value = parseInt(e.target.value, 10)
                          handleChange('guests', Number.isNaN(value) ? 1 : Math.min(10, Math.max(1, value)))
                        }}
                        className="w-16 bg-transparent text-center text-base font-medium tabular-nums text-[#2C2C2C] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleGuestStep(1)}
                        disabled={formData.guests >= 10}
                        aria-label="Aumenta numero ospiti"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#2C2C2C] transition-colors hover:bg-white disabled:opacity-35"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.8} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rsvp-allergies"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[#2C2C2C]"
                    >
                      {rsvp.labels.allergies}
                    </label>
                    <textarea
                      id="rsvp-allergies"
                      rows={3}
                      value={formData.allergies}
                      onChange={(e) => handleChange('allergies', e.target.value)}
                      placeholder={rsvp.labels.allergiesPlaceholder}
                      className="mt-2 w-full resize-none rounded-xl border border-[#2C2C2C]/12 bg-[#FAF8F5] px-4 py-3 text-sm text-[#2C2C2C] placeholder:text-[#595550]/50 transition-colors focus:border-[#5D7F8E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#5D7F8E]/20"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5D7F8E] px-6 py-4 text-xs font-medium uppercase tracking-[0.16em] text-white shadow-[0_4px_14px_rgba(93,127,142,0.28)] transition-all hover:bg-[#486673] active:scale-[0.98]"
              >
                <Send className="h-3.5 w-3.5" strokeWidth={1.8} />
                {rsvp.labels.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
