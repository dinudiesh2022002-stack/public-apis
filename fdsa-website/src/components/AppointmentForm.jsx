import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ShieldCheck, Phone } from 'lucide-react'
import { SERVICES, BIZ } from '../data.js'
import { validateAppointment } from '../lib/validate.js'

const EMPTY = { name: '', email: '', phone: '', date: '', time: '', service: '', message: '' }
const TIMES = ['Early morning (7:30–9:00 AM)', 'Morning (9:00 AM–12:00 PM)', 'Afternoon (12:00–3:00 PM)', 'Late afternoon (3:00–5:00 PM)', 'Evening, Mondays only (5:00–7:00 PM)']

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-navy">{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="mt-1.5 text-[13px] text-rose-600">{error}</p>}
    </div>
  )
}

export default function AppointmentForm({ defaultService = '' }) {
  const [v, setV] = useState({ ...EMPTY, service: defaultService })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }) }
  const a = (k) => ({ id: k, name: k, value: v[k], onChange: set(k), 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  const submit = (e) => {
    e.preventDefault()
    const errs = validateAppointment(v)
    setErrors(errs)
    if (Object.keys(errs).length) { document.getElementById(Object.keys(errs)[0])?.focus(); return }
    // shortcut: demo only, nothing is sent; connect an authorized HIPAA-compliant booking backend before launch
    setSent(true)
  }

  return (
    <div className="glass-strong relative overflow-hidden rounded-[32px] p-6 md:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }} className="flex h-20 w-20 items-center justify-center rounded-full bg-mint shadow-[0_20px_40px_-12px_rgba(31,158,127,0.6)]">
              <Check size={38} strokeWidth={2.5} />
            </motion.div>
            <h3 className="mt-6 text-[28px] font-semibold tracking-tight">Thank you, {v.name.split(' ')[0]}.</h3>
            <p className="mt-2 max-w-md text-ink">Your request for <strong className="font-semibold text-navy">{v.service}</strong> has been noted. Our team would contact you to confirm a time.</p>
            <p className="mt-4 rounded-2xl bg-amber-50 px-4 py-2 text-[13px] text-amber-800">Demo form: no data was sent. Please call {BIZ.phone} to book for now.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href={BIZ.phoneHref} className="btn-dark"><Phone size={16} /> Call the office</a>
              <button className="btn-glass" onClick={() => { setV(EMPTY); setSent(false) }}>New request</button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}><input className="field" autoComplete="name" placeholder="Jane Doe" {...a('name')} /></Field>
            <Field id="email" label="Email address" error={errors.email}><input className="field" type="email" autoComplete="email" placeholder="you@email.com" {...a('email')} /></Field>
            <Field id="phone" label="Phone number" error={errors.phone}><input className="field" type="tel" autoComplete="tel" inputMode="tel" placeholder="(210) 555-0123" {...a('phone')} /></Field>
            <Field id="service" label="Service interested in" error={errors.service}>
              <select className="field appearance-none" {...a('service')}>
                <option value="">Select a service</option>
                <optgroup label="General Dentistry">{SERVICES.filter((s) => s.cat === 'general').map((s) => <option key={s.slug}>{s.name}</option>)}</optgroup>
                <optgroup label="Cosmetic Dentistry">{SERVICES.filter((s) => s.cat === 'cosmetic').map((s) => <option key={s.slug}>{s.name}</option>)}</optgroup>
                <option>Not sure yet</option>
              </select>
            </Field>
            <Field id="date" label="Preferred date" error={errors.date}><input className="field" type="date" min={new Date().toISOString().slice(0, 10)} {...a('date')} /></Field>
            <Field id="time" label="Preferred time" error={errors.time}>
              <select className="field appearance-none" {...a('time')}>
                <option value="">Select a time</option>
                {TIMES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
            <div className="md:col-span-2">
              <Field id="message" label="Additional message (optional)" error={errors.message}>
                <textarea className="field min-h-28 py-3" rows={4} maxLength={500} placeholder="Anything that helps us schedule you, like the best way to reach you." {...a('message')} />
              </Field>
              <p className="mt-2 flex items-start gap-2 text-[13px] text-ink/80"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-mint-deep" /> Please don't include medical history or other health details here. We'll go over those privately at your visit.</p>
            </div>
            <div className="flex flex-col gap-3 md:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-ink/70">Demo form. Requests are not sent until a booking system is connected.</p>
              <button type="submit" className="btn-mint !px-8">Request appointment</button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
