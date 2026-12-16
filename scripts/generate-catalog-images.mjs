import { mkdir, writeFile } from 'node:fs/promises';

const products = [
  ['140', 'mat', 'Ford EcoSport 2013–16 7D Custom Floor Mats', 'FORD ECOSPORT · 2013–16'],
  ['141', 'mat', 'Mahindra XUV 3XO Manual 7D Floor Mats', 'XUV 3XO · MANUAL'],
  ['142', 'mat', 'Mahindra XUV 3XO Automatic 7D Floor Mats', 'XUV 3XO · AUTOMATIC'],
  ['143', 'mat', 'Mahindra XUV 3XO Automatic 9D Premium Mats', 'XUV 3XO · 9D PREMIUM'],
  ['144', 'mat', 'Tata Nexon 2020 7D Luxury Floor Mats', 'TATA NEXON · 2020'],
  ['145', 'mat', 'Hyundai Creta 2024 7D Floor Mats', 'HYUNDAI CRETA · 2024'],
  ['146', 'mat', 'Toyota Innova Crysta 2016–23 7D Mats', 'INNOVA CRYSTA · 2016–23'],
  ['147', 'mat', 'Mahindra Thar 2020 7D Luxury Floor Mats', 'MAHINDRA THAR · 2020'],
  ['148', 'mat', 'Tata Punch EV 2024 7D Custom Mats', 'TATA PUNCH EV · 2024'],
  ['149', 'boot', 'Toyota Innova Crysta 7D Boot Mat', 'INNOVA CRYSTA · CARGO'],
  ['150', 'cover', 'Ford EcoSport Triple-Stitched Body Cover', 'FORD ECOSPORT · COVER'],
  ['151', 'mat', 'Ford EcoSport Custom 7D Floor Mat Set', 'FORD ECOSPORT · CUSTOM'],
  ['152', 'mat', 'Ford EcoSport 9D Premium Floor Mat Set', 'FORD ECOSPORT · 9D'],
  ['153', 'cover', 'Ford EcoSport Waterproof Body Cover', 'FORD ECOSPORT · WATERPROOF'],
  ['154', 'boot', 'Ford EcoSport Custom Boot Mat', 'FORD ECOSPORT · CARGO'],
  ['155', 'filter', 'Ford EcoSport Cabin Air Filter', 'FORD ECOSPORT · AIR FILTER'],
  ['156', 'mat', 'Ford Figo Custom Floor Mat Set', 'FORD FIGO · CUSTOM'],
  ['157', 'wiper', 'Ford Figo / Aspire Wiper Blade Pair', 'FORD FIGO / ASPIRE · WIPERS'],
  ['158', 'cover', 'Ford Figo Waterproof Body Cover', 'FORD FIGO · WATERPROOF'],
  ['159', 'mat', 'Ford Endeavour 3-Row Floor Mat Set', 'FORD ENDEAVOUR · 3-ROW'],
  ['160', 'boot', 'Ford Endeavour Boot Cargo Liner', 'FORD ENDEAVOUR · CARGO'],
  ['161', 'mat', 'Ford Mustang Premium Carpet Mat Set', 'FORD MUSTANG · CARPET'],
  ['162', 'mat', 'Mahindra XUV 3XO Manual Custom Floor Mats', 'XUV 3XO · MANUAL CUSTOM'],
  ['163', 'mat', 'Mahindra XUV 3XO Automatic Custom Floor Mats', 'XUV 3XO · AUTO CUSTOM'],
  ['164', 'cover', 'Mahindra XUV 3XO Waterproof Body Cover', 'XUV 3XO · WATERPROOF'],
];

const accents = ['#d2a33c', '#65c9c3', '#e77e55', '#91a6ed', '#b88bd2'];
const esc = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function productArt(type, name, fitment, index) {
  const accent = accents[index % accents.length];
  let shape = '';
  if (type === 'mat') {
    const extraGrooves = name.includes('9D') ? 6 : 3;
    const grooves = Array.from({ length: extraGrooves }, (_, i) =>
      `<path d="M${420 + i * 58} 334l-54 330" stroke="#e7ece9" stroke-opacity=".19" stroke-width="3"/>`,
    ).join('');
    shape = `<g filter="url(#shadow)"><path d="M350 271Q350 245 377 242h98q31 0 39 33l30 107h128l29-106q8-34 39-34h98q28 3 28 30l-7 116 70 187q10 28-17 43l-71 38q-23 12-38-10l-69-102H499l-69 102q-15 22-39 10l-70-38q-27-15-17-43l70-187z" fill="url(#mat)" stroke="${accent}" stroke-width="8" stroke-linejoin="round"/><path d="M378 270h96l46 149h-129zM801 270h-96l-46 149h129zM403 453h375l67 169-68 34-81-121H485l-81 121-68-34z" fill="none" stroke="#edf0ec" stroke-opacity=".64" stroke-width="5" stroke-linejoin="round"/>${grooves}<path d="M388 439h398" stroke="${accent}" stroke-width="3" stroke-dasharray="8 12"/></g>`;
  } else if (type === 'boot') {
    shape = `<g filter="url(#shadow)"><path d="M330 337q0-43 44-52l94-19q19-4 35 9l56 48h159l56-48q16-13 35-9l94 19q44 9 44 52v230q0 34-31 49l-231 112q-32 16-64 0L361 616q-31-15-31-49z" fill="url(#mat)" stroke="${accent}" stroke-width="8" stroke-linejoin="round"/><path d="M393 349l111-26 41 41h167l41-41 111 26v204L600 658 393 553z" fill="none" stroke="#e9eeeb" stroke-opacity=".64" stroke-width="5" stroke-linejoin="round"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${438 + i * 35} 402l${-28 + i * 7} 119" stroke="#e9eeeb" stroke-opacity=".22" stroke-width="4"/>`).join('')}<path d="M511 365h178" stroke="${accent}" stroke-width="4"/></g>`;
  } else if (type === 'cover') {
    shape = `<g filter="url(#shadow)"><path d="M257 552l35-82q18-38 62-52l116-37 88-91q31-32 79-32h128q41 0 71 28l90 85 87 33q36 14 52 46l37 102q8 23-11 36l-48 33q-20 13-38-4l-59-53H405l-61 54q-17 15-36 4l-43-27q-18-11-8-43z" fill="url(#mat)" stroke="${accent}" stroke-width="8" stroke-linejoin="round"/><path d="M311 535l48-71 128-43 91-93q20-20 51-20h123q28 0 50 20l92 87 100 40 40 77-42 25-76-61H425l-75 62z" fill="none" stroke="#e9eeeb" stroke-opacity=".53" stroke-width="5" stroke-linejoin="round"/><path d="M417 435q185 48 385-2M395 479q206 63 432-4M472 388l42 105M745 385l-34 104" fill="none" stroke="#edf0ec" stroke-opacity=".26" stroke-width="4"/><circle cx="405" cy="584" r="54" fill="#101c24" stroke="${accent}" stroke-width="9"/><circle cx="895" cy="584" r="54" fill="#101c24" stroke="${accent}" stroke-width="9"/><circle cx="405" cy="584" r="23" fill="#314653"/><circle cx="895" cy="584" r="23" fill="#314653"/></g>`;
  } else if (type === 'filter') {
    shape = `<g filter="url(#shadow)" transform="rotate(-8 600 470)"><path d="M350 281h508q42 0 42 42v295q0 42-42 42H350q-42 0-42-42V323q0-42 42-42z" fill="url(#mat)" stroke="${accent}" stroke-width="9"/><path d="M360 303h488v335H360z" fill="#d9dfd9" fill-opacity=".12" stroke="#eef2ee" stroke-opacity=".6" stroke-width="4"/>${Array.from({ length: 19 }, (_, i) => `<path d="M${382 + i * 24} 314v311" stroke="#dfe8e4" stroke-opacity="${i % 2 ? '.3' : '.65'}" stroke-width="5"/>`).join('')}<path d="M336 329h21v285h-21M848 329h25v285h-25" fill="${accent}" fill-opacity=".72"/></g>`;
  } else {
    shape = `<g filter="url(#shadow)"><path d="M300 360q30-61 103-73h394q73 12 103 73l67 150-33 18-79-126H345l-79 126-33-18z" fill="url(#mat)" stroke="${accent}" stroke-width="8" stroke-linejoin="round"/><path d="M340 392h520M326 422h548" stroke="#edf0ec" stroke-opacity=".45" stroke-width="5"/><g fill="${accent}" stroke="#edf0ec" stroke-opacity=".65" stroke-width="3"><rect x="298" y="507" width="470" height="27" rx="13" transform="rotate(-13 298 507)"/><rect x="440" y="568" width="470" height="27" rx="13" transform="rotate(-13 440 568)"/></g><path d="M357 523l68-19M499 584l68-20" stroke="#10202b" stroke-width="8" stroke-linecap="round"/></g>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img" aria-label="${esc(name)} product illustration">
    <defs><linearGradient id="bg" x2=".95" y2="1"><stop stop-color="#17384b"/><stop offset=".57" stop-color="#0b1b27"/><stop offset="1" stop-color="#07121b"/></linearGradient><linearGradient id="mat" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accent}" stop-opacity=".95"/><stop offset=".48" stop-color="#263d49"/><stop offset="1" stop-color="#111c25"/></linearGradient><radialGradient id="glow"><stop stop-color="${accent}" stop-opacity=".23"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient><filter id="shadow" x="-.2" y="-.2" width="1.4" height="1.5"><feDropShadow dx="0" dy="26" stdDeviation="22" flood-color="#02070b" flood-opacity=".7"/></filter></defs>
    <rect width="1200" height="900" fill="url(#bg)"/><circle cx="880" cy="375" r="405" fill="url(#glow)"/><path d="M0 714h1200M0 730h1200" stroke="#94a5a6" stroke-opacity=".1"/><path d="M0 82h1200" stroke="${accent}" stroke-opacity=".6" stroke-width="2"/><text x="70" y="58" fill="#c3d0ce" font-family="Arial,sans-serif" font-size="18" letter-spacing="5">MODMYRIDE  /  PRODUCT STUDY</text>
    <g opacity=".28" fill="none" stroke="${accent}" stroke-width="1"><circle cx="600" cy="440" r="295"/><circle cx="600" cy="440" r="350" stroke-dasharray="3 14"/></g>${shape}
    <rect x="54" y="766" width="1092" height="90" rx="8" fill="#07141d" fill-opacity=".82" stroke="#8ba1a7" stroke-opacity=".28"/><text x="82" y="802" fill="${accent}" font-family="Arial,sans-serif" font-size="15" letter-spacing="4">${esc(fitment)}</text><text x="82" y="835" fill="#f0f2ed" font-family="Arial,sans-serif" font-size="23" font-weight="600">${esc(name)}</text><text x="1110" y="832" text-anchor="end" fill="#91a4a9" font-family="monospace" font-size="17">MMR-AF-${products[index][0]}</text>
  </svg>`;
}

const target = new URL('../public/images/products/catalog/', import.meta.url);
await mkdir(target, { recursive: true });
await Promise.all(products.map(async ([sku, type, name, fitment], index) => {
  const svg = productArt(type, name, fitment, index);
  await writeFile(new URL(`mmr-af-${sku}.svg`, target), svg);
}));
console.log(`Generated ${products.length} unique catalog illustrations.`);
