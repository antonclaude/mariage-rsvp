'use client'

import { useState, FormEvent } from 'react'
import FadeIn from '../ui/FadeIn'
import { HeartSketch } from '../ui/HeartSVG'
import { useLanguage } from '@/context/LanguageContext'

type FormState = {
  full_name: string
  phone: string
  email: string
  attendance_mairie: string
  attendance_domaine: string
  dietary: string[]
  dietary_other: string
  staying_overnight: string
  message: string
}

const INITIAL_STATE: FormState = {
  full_name: '',
  phone: '',
  email: '',
  attendance_mairie: '',
  attendance_domaine: '',
  dietary: [],
  dietary_other: '',
  staying_overnight: '',
  message: '',
}

export default function RSVPSection() {
  const { t } = useLanguage()
  const r = t.rsvp

  const [form, setForm] = useState<FormState>(INITIAL_STATE)
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errors, setErrors] = useState<{ name?: string; attendanceMairie?: string; attendanceDomain?: string }>({})

  const toggleDiet = (option: string) => {
    setForm((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(option)
        ? prev.dietary.filter((d) => d !== option)
        : [...prev.dietary, option],
    }))
  }

  const validate = () => {
    const newErrors: { name?: string; attendanceMairie?: string; attendanceDomain?: string } = {}
    if (!form.full_name.trim()) newErrors.name = r.requiredName
    if (!form.attendance_mairie) newErrors.attendanceMairie = r.requiredAttendanceMairie
    if (!form.attendance_domaine) newErrors.attendanceDomain = r.requiredAttendanceDomain
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('sending')

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (!res.ok) throw new Error('Server error')

      setStatus('success')
      setForm(INITIAL_STATE)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <section className="section-wrapper">
        <FadeIn>
          <HeartSketch size={56} className="mx-auto mb-6" />
          <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-4">
            {r.successTitle}
          </h2>
          <p className="font-mono text-navy/70 text-sm sm:text-base tracking-wide leading-relaxed max-w-sm mx-auto">
            {r.successText}
          </p>
        </FadeIn>
      </section>
    )
  }

  return (
    <section className="section-wrapper">
      <FadeIn>
        <h2 className="font-playfair text-navy text-3xl sm:text-4xl font-semibold mb-3">
          {r.title}
        </h2>
        <p className="font-mono text-navy/60 text-sm tracking-wide">
          {r.subtitle}
        </p>
        <p className="font-mono text-navy/50 text-xs tracking-wide mt-1 italic">
          {r.deadline}
        </p>
      </FadeIn>

      <FadeIn delay={100}>
        <form onSubmit={handleSubmit} className="mt-10 text-left space-y-8 max-w-md mx-auto">

          {/* Full name */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.nameLabel}
            </label>
            <input
              type="text"
              className="input-underline"
              placeholder={r.namePlaceholder}
              value={form.full_name}
              onChange={(e) => setForm((p) => ({ ...p, full_name: e.target.value }))}
            />
            {errors.name && (
              <p className="text-rose-500 text-xs mt-1 font-mono">{errors.name}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.phoneLabel}
            </label>
            <input
              type="tel"
              className="input-underline"
              placeholder={r.phonePlaceholder}
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.emailLabel}
            </label>
            <input
              type="email"
              className="input-underline"
              placeholder={r.emailPlaceholder}
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            />
          </div>

          {/* Attendance — Mairie */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.attendanceMairieLabel}
            </label>
            <div className="space-y-3">
              {r.attendanceOptions.map((opt, i) => (
                <label key={i} className="radio-option">
                  <input
                    type="radio"
                    name="attendance_mairie"
                    value={opt}
                    checked={form.attendance_mairie === opt}
                    onChange={(e) => setForm((p) => ({ ...p, attendance_mairie: e.target.value }))}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {errors.attendanceMairie && (
              <p className="text-rose-500 text-xs mt-1 font-mono">{errors.attendanceMairie}</p>
            )}
          </div>

          {/* Attendance — Domaine */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.attendanceDomainLabel}
            </label>
            <div className="space-y-3">
              {r.attendanceOptions.map((opt, i) => (
                <label key={i} className="radio-option">
                  <input
                    type="radio"
                    name="attendance_domaine"
                    value={opt}
                    checked={form.attendance_domaine === opt}
                    onChange={(e) => setForm((p) => ({ ...p, attendance_domaine: e.target.value }))}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {errors.attendanceDomain && (
              <p className="text-rose-500 text-xs mt-1 font-mono">{errors.attendanceDomain}</p>
            )}
          </div>

          {/* Dietary */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.dietLabel}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {r.dietOptions.map((opt, i) => (
                <label key={i} className="checkbox-option">
                  <input
                    type="checkbox"
                    checked={form.dietary.includes(opt)}
                    onChange={() => toggleDiet(opt)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {/* Dietary other */}
            <div className="mt-4">
              <label className="block font-mono text-navy/50 text-xs tracking-wide mb-2">
                {r.dietOtherLabel}
              </label>
              <input
                type="text"
                className="input-underline text-sm"
                placeholder={r.dietOtherPlaceholder}
                value={form.dietary_other}
                onChange={(e) => setForm((p) => ({ ...p, dietary_other: e.target.value }))}
              />
            </div>
          </div>

          {/* Staying overnight */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.stayingLabel}
            </label>
            <div className="space-y-3">
              {r.stayingOptions.map((opt, i) => (
                <label key={i} className="radio-option">
                  <input
                    type="radio"
                    name="staying"
                    value={opt}
                    checked={form.staying_overnight === opt}
                    onChange={(e) => setForm((p) => ({ ...p, staying_overnight: e.target.value }))}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block font-mono text-navy/70 text-sm tracking-wide mb-3">
              {r.messageLabel}
            </label>
            <textarea
              className="input-underline text-sm"
              placeholder={r.messagePlaceholder}
              rows={3}
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            />
          </div>

          {/* Error message */}
          {status === 'error' && (
            <p className="text-rose-500 text-sm font-mono text-center">{r.errorText}</p>
          )}

          {/* Submit */}
          <div className="text-center pt-2">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="bg-blue-btn hover:bg-blue-btn-hover disabled:opacity-60 text-white font-mono text-sm tracking-widest px-10 py-3.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
            >
              {status === 'sending' ? r.sendingBtn : r.sendBtn}
            </button>
          </div>
        </form>
      </FadeIn>
    </section>
  )
}
