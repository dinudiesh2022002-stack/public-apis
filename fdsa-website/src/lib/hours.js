import { HOURS } from '../data.js'

const toMin = (t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }

export const fmt = (t) => {
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

// Current weekday + minutes in San Antonio, whatever the visitor's timezone.
export function chicagoNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t).value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function openStatus(now = chicagoNow(), hours = HOURS) {
  const today = hours[now.day]
  if (today.open && now.minutes >= toMin(today.open) && now.minutes < toMin(today.close)) {
    return { open: true, label: `Open now · until ${fmt(today.close)}` }
  }
  for (let i = 0; i < 7; i++) {
    const d = (now.day + i) % 7
    const h = hours[d]
    if (!h.open || (i === 0 && now.minutes >= toMin(h.open))) continue
    return { open: false, label: `Closed · opens ${i === 0 ? 'today' : i === 1 ? 'tomorrow' : h.day} ${fmt(h.open)}` }
  }
  return { open: false, label: 'Closed' }
}
