// Returns { field: message } for invalid fields; empty object when the form is valid.
export function validateAppointment(v, today = new Date()) {
  const e = {}
  if (!v.name || v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email || '')) e.email = 'Please enter a valid email address.'
  const digits = (v.phone || '').replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 11) e.phone = 'Please enter a 10-digit phone number.'
  if (!v.date) e.date = 'Please choose a preferred date.'
  else {
    const d = new Date(v.date + 'T12:00:00')
    const t = new Date(today); t.setHours(0, 0, 0, 0)
    if (Number.isNaN(d.getTime()) || d < t) e.date = 'Please choose a date from today onward.'
    else if (d.getDay() === 0 || d.getDay() === 6) e.date = 'The office is closed on weekends. Please pick Monday to Friday.'
  }
  if (!v.time) e.time = 'Please choose a preferred time.'
  if (!v.service) e.service = 'Please choose a service.'
  if ((v.message || '').length > 500) e.message = 'Please keep your message under 500 characters.'
  return e
}
