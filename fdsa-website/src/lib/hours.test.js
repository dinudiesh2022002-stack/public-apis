import assert from 'node:assert/strict'
import { openStatus, fmt, chicagoNow } from './hours.js'

assert.equal(fmt('07:30'), '7:30 AM')
assert.equal(fmt('19:00'), '7:00 PM')
assert.equal(fmt('12:00'), '12:00 PM')
assert.equal(openStatus({ day: 1, minutes: 11 * 60 }).label, 'Open now · until 7:00 PM')
assert.equal(openStatus({ day: 1, minutes: 9 * 60 }).label, 'Closed · opens today 10:30 AM')
assert.equal(openStatus({ day: 1, minutes: 19 * 60 }).label, 'Closed · opens tomorrow 8:30 AM')
assert.equal(openStatus({ day: 5, minutes: 15 * 60 }).label, 'Closed · opens Monday 10:30 AM')
assert.equal(openStatus({ day: 6, minutes: 12 * 60 }).label, 'Closed · opens Monday 10:30 AM')
// 2026-01-05 17:00 UTC is Monday 11:00 in San Antonio (CST, UTC-6)
assert.deepEqual(chicagoNow(new Date('2026-01-05T17:00:00Z')), { day: 1, minutes: 660 })
console.log('hours: all tests passed')

import { validateAppointment } from './validate.js'
const today = new Date('2026-12-03T10:00:00') // a Thursday
const ok = { name: 'Ana Ruiz', email: 'ana@example.com', phone: '(210) 555-0134', date: '2026-12-07', time: 'Morning', service: 'Dental Checkups' }
assert.deepEqual(validateAppointment(ok, today), {})
assert.ok(validateAppointment({ ...ok, email: 'nope' }, today).email)
assert.ok(validateAppointment({ ...ok, phone: '123' }, today).phone)
assert.ok(validateAppointment({ ...ok, date: '2026-12-01' }, today).date) // past
assert.match(validateAppointment({ ...ok, date: '2026-12-05' }, today).date, /weekends/) // Saturday
assert.deepEqual(Object.keys(validateAppointment({}, today)).sort(), ['date', 'email', 'name', 'phone', 'service', 'time'])
console.log('validate: all tests passed')
