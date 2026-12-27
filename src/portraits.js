// Drawn portraits, the same set as karyahrms.in. Each entry is [background, shapes] on a 120 x 120 canvas.
const body = c => `<path d="M8 124C9 98 30 87 48 82h24c18 5 39 16 40 42z" fill="${c}"/>`;
const neck = (s, d) => `<path d="M50 60h20v20c0 8-20 8-20 0z" fill="${s}"/><path d="M50 66c6 7 14 7 20 0v5c-5 7-15 7-20 0z" fill="${d}"/>`;
const head = s => `<path d="M42 44c0-14 8-22 18-22s18 8 18 22c0 15-8 26-18 26S42 59 42 44z" fill="${s}"/>`;
const ears = s => `<circle cx="41.500" cy="48" r="4" fill="${s}"/><circle cx="78.500" cy="48" r="4" fill="${s}"/>`;
const collar = c => `<path d="M47 80l13 14-9 9-10-19zM73 80L60 94l9 9 10-19z" fill="${c}"/>`;
const P = {
  // HR: hair tied back, sari
  hr: ['#dcc8ff', `<circle cx="60" cy="17" r="10" fill="#2a1233"/><path d="M38 50c-3-22 8-34 22-34s25 12 22 34l-6 6H44z" fill="#2a1233"/>` + neck('#b97a56', '#9c6243') + body('#b98be8') + `<path d="M48 82c3 10 21 10 24 0l6 2c-5 17-31 17-36 0z" fill="#b97a56"/><path d="M78 84c18 6 33 17 34 40H36C44 104 66 100 78 84z" fill="#6a2fd0"/><path d="M78 84c-12 16-34 20-42 40h7c8-18 30-21 41-37z" fill="#efc4ff"/>` + ears('#b97a56') + head('#c98a63') + `<path d="M41 46c0-18 9-25 19-25s19 7 19 25c-4-9-10-15-19-19-9 4-15 10-19 19z" fill="#2a1233"/>`],
  // Plant: helmet and work vest
  plant: ['#b9a0f5', neck('#8f5b3c', '#754628') + body('#3f3a78') + `<path d="M30 90l14-6 8 40H26zM90 90l-14-6-8 40h26z" fill="#a868f0"/><path d="M28 106h22v7H27zM70 106h22l1 7H70z" fill="#f3e8ff"/>` + collar('#565099') + ears('#8f5b3c') + head('#a06a47') + `<path d="M38 41c0-17 9-26 22-26s22 9 22 26z" fill="#fff"/><path d="M55 15h10v18H55z" fill="#dccbfa"/><path d="M34 39h52c2 0 3 5 0 5H34c-3 0-2-5 0-5z" fill="#e8ddfc"/>`],
  // Owner: grey hair, spectacles, jacket
  owner: ['#efd3fb', neck('#c58c68', '#a97150') + body('#2f0a58') + `<path d="M48 82l12 15 12-15 3 1-9 41H54l-9-41z" fill="#fff"/><path d="M57 96h6l3 28H54z" fill="#8a3fd6"/><path d="M48 81l-9 5 3 17 13 21zM72 81l9 5-3 17-13 21z" fill="#43177a"/>` + ears('#c58c68') + head('#d6a07b') + `<path d="M40 46c-3-19 8-28 20-28s23 9 20 28l-3-1c0-8-3-12-6-15-8 2-17 2-22 0-3 3-6 7-6 15z" fill="#c9c3d6"/><g fill="none" stroke="#2f0a58" stroke-width="2"><circle cx="52" cy="48" r="6"/><circle cx="68" cy="48" r="6"/><path d="M58 47h4M46 47l-4-1M74 47l4-1"/></g>`],
  // Manager: long hair, jacket
  manager: ['#c7adfa', `<path d="M36 48c-2-22 10-32 24-32s26 10 24 32c0 16 3 26 7 36-9 7-53 7-62 0 4-10 7-20 7-36z" fill="#3a1a2c"/>` + neck('#d09a74', '#b37e5a') + body('#c04fd6') + `<path d="M48 82l12 22 12-22z" fill="#fff"/><path d="M49 80c2 6 20 6 22 0l1 2-12 14-12-14z" fill="#d09a74"/><path d="M48 81l-8 4 5 18 15 21 15-21 5-18-8-4-12 24z" fill="#a636c0"/>` + head('#dfab85') + `<path d="M41 50c-1-20 8-29 20-29 11 0 19 9 18 29-3-12-8-19-14-23-6 8-15 12-24 23z" fill="#3a1a2c"/>`],
  // Accounts: turban and beard
  accounts: ['#e4d6ff', neck('#b57b55', '#985f3d') + body('#7443de') + collar('#9a73ee') + head('#c58c65') + `<path d="M42 48c1 5 5 7 9 7 5-3 13-3 18 0 4 0 8-2 9-7 2 17-6 28-18 28S40 65 42 48z" fill="#231225"/><path d="M36 42c-3-19 9-31 24-31s27 12 24 31c-7-7-15-10-24-10s-17 3-24 10z" fill="#4a1fb0"/><path d="M36 42C40 26 56 18 80 22c-14-1-30 5-44 20zM84 42C82 28 72 20 56 17c14 0 28 8 28 25z" fill="#6b3ad4"/><path d="M52 33l8-9 8 9c-5-1-11-1-16 0z" fill="#f0c4ff"/>`],
  // Employee: short hair, shirt and ID card
  employee: ['#f0dcff', neck('#a56d49', '#8a5534') + body('#fff') + `<path d="M8 124C9 98 30 87 48 82l12 14 12-14c18 5 39 16 40 42z" fill="#e6dafa"/>` + collar('#fff') + `<path d="M46 84l14 26 14-26" fill="none" stroke="#6a2fd0" stroke-width="3"/><rect x="52" y="108" width="16" height="16" rx="2" fill="#6a2fd0"/>` + ears('#a56d49') + head('#b87f59') + `<path d="M41 45c-4-19 7-28 20-28 14 0 21 11 18 28l-3-2c0-6-2-10-5-13-9 3-18 1-23-2-3 4-4 9-4 15z" fill="#1f1020"/>`]
};

const NS = 'xmlns="http://www.w3.org/2000/svg"';
const clip = '<clipPath id="round"><circle cx="60" cy="60" r="60"/></clipPath>';
const uri = svg => 'data:image/svg+xml,' + encodeURIComponent(svg);
// from/to swaps one colour, so two people can share a drawing and still look different
const draw = (kind, from, to) => {
  const art = `<g clip-path="url(#round)"><rect width="120" height="120" fill="${P[kind][0]}"/>${P[kind][1]}</g>`;
  return from ? art.replaceAll(from, to) : art;
};
const portrait = (...look) => uri(`<svg ${NS} viewBox="0 0 120 120">${clip}${draw(...look)}</svg>`);

export const PORTRAITS = {
  'Aarav Mehta': portrait('employee'),
  'Neha Kapoor': portrait('hr'),
  'Kabir Sharma': portrait('plant'),
  'Ishita Rao': portrait('manager'),
  'Dev Malhotra': portrait('employee', '#1f1020', '#5a4a3a'),
  'Priya Nair': portrait('hr', '#6a2fd0', '#a02f86'),
  'Arjun Bhatia': portrait('accounts'),
  'Sara Khan': portrait('manager', '#3a1a2c', '#1d1430'),
  'Rohan Khanna': portrait('owner'),
};

export const TEAM_ROW = uri(`<svg ${NS} viewBox="0 0 660 260">${clip}${[['manager', 20, 128, 120], ['plant', 128, 96, 140], ['hr', 254, 70, 170], ['accounts', 408, 96, 140], ['owner', 526, 128, 120]]
  .map(([kind, x, y, size]) => `<g transform="translate(${x} ${y}) scale(${size / 120})">${draw(kind)}</g>`).join('')}</svg>`);
