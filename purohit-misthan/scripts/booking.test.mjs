import assert from 'node:assert/strict';
import { bookingLink } from '../src/booking.js';

const ok = bookingLink('919928739537', { name: ' Ramesh ', people: '4', date: '2026-12-05', time: '19:30' });
assert.ok(ok.url.startsWith('https://wa.me/919928739537?text='));
assert.match(decodeURIComponent(ok.url), /Naam: Ramesh\nLog: 4\nTareekh: 05\/12\/2026\nSamay: 19:30/);
assert.ok(bookingLink('1', { name: '', people: 2, date: 'x', time: 'y' }).error);
assert.ok(bookingLink('1', { name: 'a', people: 0, date: 'x', time: 'y' }).error);
assert.ok(bookingLink('1', { name: 'a', people: 2.5, date: 'x', time: 'y' }).error);
assert.ok(bookingLink('1', { name: 'a', people: 2, date: '', time: 'y' }).error);
console.log('booking tests passed');
