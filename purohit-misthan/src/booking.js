// Builds the WhatsApp table-booking link. Returns { error } or { url }.
export function bookingLink(number, { name, people, date, time }) {
  name = (name || '').trim();
  const n = Number(people);
  if (!name) return { error: 'Kripya apna naam likhein.' };
  if (!Number.isInteger(n) || n < 1 || n > 60) return { error: 'Log 1 se 60 ke beech hone chahiye.' };
  if (!date) return { error: 'Kripya tareekh chunein.' };
  if (!time) return { error: 'Kripya samay chunein.' };
  const [y, m, d] = date.split('-');
  const msg = `Namaste! Table book karna hai.\nNaam: ${name}\nLog: ${n}\nTareekh: ${d}/${m}/${y}\nSamay: ${time}`;
  return { url: `https://wa.me/${number}?text=${encodeURIComponent(msg)}` };
}
