/* app.js – Skissbordet. Dokumentation av tekniska lösningar: skisser med vyer
   och måttangivelser, ord samt fysiska och digitala modeller.
   Teknik åk 4–6 (Lgr22 TK.4-6.3.4).
   Allt ritas i kod, ingen bildfil och ingen talsyntes – bara förinspelade
   mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = { niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false, ljud: true, ratt: false };

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  const typ = D.nivaer[S.niva].scen;
  if (typ === 'vyer') ritaVyer(w, h);
  else if (typ === 'matt') ritaMatt(w, h);
  else ritaModell(w, h);
}

/* varningstriangel med utropstecken */
function varning(x, y, s) {
  ctx.fillStyle = '#E8B23A';
  ctx.strokeStyle = '#8A5A1E';
  ctx.lineWidth = Math.max(2, s * 0.05);
  ctx.beginPath();
  ctx.moveTo(x, y - s * 0.58);
  ctx.lineTo(x + s * 0.58, y + s * 0.46);
  ctx.lineTo(x - s * 0.58, y + s * 0.46);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4A3418';
  ctx.beginPath(); ctx.roundRect(x - s * 0.06, y - s * 0.24, s * 0.12, s * 0.38, s * 0.05); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y + s * 0.28, s * 0.07, 0, Math.PI * 2); ctx.fill();
}

function gnista(x, y, s) {
  ctx.strokeStyle = '#D2553F';
  ctx.lineWidth = Math.max(2, s * 0.07);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.05, y - s * 0.30);
  ctx.lineTo(x - s * 0.12, y + s * 0.02);
  ctx.lineTo(x + s * 0.04, y + s * 0.02);
  ctx.lineTo(x - s * 0.08, y + s * 0.32);
  ctx.stroke();
}

function text(t, x, y, storlek, farg, justering) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = '700 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

/* ---------- ritade scener: skissbordet ---------- */

/* rutnät som på ett skisspapper */
function rutnat(w, h, steg) {
  ctx.strokeStyle = 'rgba(62,90,107,0.10)';
  ctx.lineWidth = 1;
  for (let x = steg; x < w; x += steg) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = steg; y < h; y += steg) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
}

function papper(w, h) {
  ctx.fillStyle = '#F7EFE2';
  ctx.fillRect(0, 0, w, h);
  rutnat(w, h, Math.max(18, Math.min(w, h) * 0.055));
}

/* en ritad detalj: rektangel med ritstil */
function detalj(x, y, bw, bh, fyll) {
  ctx.fillStyle = fyll || '#FBF6EC';
  ctx.strokeStyle = '#3E5A6B';
  ctx.lineWidth = Math.max(2, Math.min(bw, bh) * 0.03);
  ctx.beginPath(); ctx.rect(x, y, bw, bh); ctx.fill(); ctx.stroke();
}

function streckad(x1, y1, x2, y2, farg) {
  ctx.save();
  ctx.strokeStyle = farg || '#3E5A6B';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.restore();
}

/* måttlinje med pilar och siffra */
function matt(x1, y1, x2, y2, siffra, storlek, lodrat) {
  const f = '#C97B5A';
  ctx.strokeStyle = f; ctx.fillStyle = f;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  const a = Math.atan2(y2 - y1, x2 - x1), p = Math.max(6, storlek * 0.45);
  [[x1, y1, a], [x2, y2, a + Math.PI]].forEach(function (q) {
    ctx.beginPath();
    ctx.moveTo(q[0], q[1]);
    ctx.lineTo(q[0] + Math.cos(q[2] - 0.42) * p, q[1] + Math.sin(q[2] - 0.42) * p);
    ctx.lineTo(q[0] + Math.cos(q[2] + 0.42) * p, q[1] + Math.sin(q[2] + 0.42) * p);
    ctx.closePath(); ctx.fill();
  });
  text(siffra, (x1 + x2) / 2 + (lodrat ? -storlek * 1.1 : 0),
    (y1 + y2) / 2 + (lodrat ? 0 : -storlek * 0.85), storlek, f);
}

/* Nivå 1: tre vyer av samma låda, med en dold kant. */
function ritaVyer(w, h) {
  const u = Math.min(w, h);
  papper(w, h);
  const topp = h * 0.13, bh = h * 0.50;
  const bredd = w * 0.235, mellan = w * 0.055;
  const x0 = (w - (bredd * 3 + mellan * 2)) / 2;

  /* framifrån: bredd x höjd */
  detalj(x0, topp, bredd, bh, '#FBF6EC');
  streckad(x0 + bredd * 0.22, topp + bh * 0.72, x0 + bredd * 0.78, topp + bh * 0.72);
  text('framifrån', x0 + bredd / 2, topp + bh + u * 0.085, u * 0.050, '#3E5A6B');
  text('bredd + höjd', x0 + bredd / 2, topp + bh + u * 0.145, u * 0.040, '#7A6A55');

  /* ovanifrån: bredd x djup, med hålet som streckad ring */
  const x1 = x0 + bredd + mellan, djup = bh * 0.66;
  detalj(x1, topp, bredd, djup, '#FBF6EC');
  ctx.save();
  ctx.strokeStyle = '#3E5A6B'; ctx.lineWidth = 2; ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.arc(x1 + bredd / 2, topp + djup / 2, Math.min(bredd, djup) * 0.26, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  text('ovanifrån', x1 + bredd / 2, topp + bh + u * 0.085, u * 0.050, '#3E5A6B');
  text('bredd + djup', x1 + bredd / 2, topp + bh + u * 0.145, u * 0.040, '#7A6A55');

  /* från sidan: djup x höjd */
  const x2 = x1 + bredd + mellan, smal = bredd * 0.62;
  detalj(x2 + (bredd - smal) / 2, topp, smal, bh, '#FBF6EC');
  streckad(x2 + (bredd - smal) / 2, topp + bh * 0.30, x2 + (bredd + smal) / 2, topp + bh * 0.30);
  text('från sidan', x2 + bredd / 2, topp + bh + u * 0.085, u * 0.050, '#3E5A6B');
  text('djup + höjd', x2 + bredd / 2, topp + bh + u * 0.145, u * 0.040, '#7A6A55');

  /* blyertspenna i hörnet */
  const px = w * 0.90, py = h * 0.88;
  ctx.save();
  ctx.translate(px, py); ctx.rotate(-0.5);
  ctx.fillStyle = '#E8B23A'; ctx.strokeStyle = '#8A5A1E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-u * 0.02, -u * 0.11, u * 0.04, u * 0.20, 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3E5A6B';
  ctx.beginPath(); ctx.moveTo(-u * 0.02, u * 0.09); ctx.lineTo(0, u * 0.145); ctx.lineTo(u * 0.02, u * 0.09); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* Nivå 2: en hylla med måttlinjer, en siffra saknas. */
function ritaMatt(w, h) {
  const u = Math.min(w, h);
  papper(w, h);
  const bw = w * 0.50, bh = h * 0.44;
  const x = w * 0.24, y = h * 0.20;
  detalj(x, y, bw, bh, '#FBF6EC');

  /* två hyllplan */
  ctx.strokeStyle = '#3E5A6B'; ctx.lineWidth = 2;
  [0.34, 0.67].forEach(function (k) {
    ctx.beginPath(); ctx.moveTo(x, y + bh * k); ctx.lineTo(x + bw, y + bh * k); ctx.stroke();
  });

  /* bredd överst */
  matt(x, y - u * 0.075, x + bw, y - u * 0.075, '800 mm', u * 0.055, false);
  /* höjd till vänster */
  matt(x - u * 0.075, y, x - u * 0.075, y + bh, '?', u * 0.062, true);
  /* djup till höger */
  matt(x + bw + u * 0.075, y, x + bw + u * 0.075, y + bh, '300 mm', u * 0.050, true);

  text('en hylla sedd framifrån', w / 2, h * 0.87, u * 0.048, '#3E5A6B');
  text('alla mått i millimeter', w / 2, h * 0.94, u * 0.040, '#7A6A55');
}

/* Nivå 3: skiss, fysisk modell och digital modell sida vid sida. */
function ritaModell(w, h) {
  const u = Math.min(w, h);
  papper(w, h);
  const bw = w * 0.26, mellan = w * 0.055;
  const x0 = (w - (bw * 3 + mellan * 2)) / 2, y = h * 0.16, bh = h * 0.50;

  /* 1: skiss – papper med blyertsstreck */
  ctx.fillStyle = '#FBF6EC'; ctx.strokeStyle = '#3E5A6B'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x0, y, bw, bh, u * 0.012); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#7A8A94'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0 + bw * 0.18, y + bh * 0.70);
  ctx.lineTo(x0 + bw * 0.18, y + bh * 0.36);
  ctx.lineTo(x0 + bw * 0.50, y + bh * 0.22);
  ctx.lineTo(x0 + bw * 0.82, y + bh * 0.36);
  ctx.lineTo(x0 + bw * 0.82, y + bh * 0.70);
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x0 + bw * 0.18, y + bh * 0.36); ctx.lineTo(x0 + bw * 0.82, y + bh * 0.36); ctx.stroke();
  text('skiss', x0 + bw / 2, y + bh + u * 0.075, u * 0.050, '#3E5A6B');

  /* 2: fysisk modell – klossar och en vikt */
  const x1 = x0 + bw + mellan;
  ctx.fillStyle = '#FBF6EC'; ctx.strokeStyle = '#3E5A6B'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x1, y, bw, bh, u * 0.012); ctx.fill(); ctx.stroke();
  const by = y + bh * 0.66;
  ctx.fillStyle = '#D9C7A8'; ctx.strokeStyle = '#8A6B44'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.rect(x1 + bw * 0.14, by, bw * 0.20, bh * 0.16); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.rect(x1 + bw * 0.66, by, bw * 0.20, bh * 0.16); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C9A87C';
  ctx.beginPath(); ctx.rect(x1 + bw * 0.10, by - bh * 0.07, bw * 0.80, bh * 0.07); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C97B5A'; ctx.strokeStyle = '#8A4A32';
  ctx.beginPath(); ctx.roundRect(x1 + bw * 0.36, by - bh * 0.20, bw * 0.28, bh * 0.13, 3); ctx.fill(); ctx.stroke();
  text('fysisk modell', x1 + bw / 2, y + bh + u * 0.075, u * 0.050, '#3E5A6B');

  /* 3: digital modell – kub i perspektiv med rutnät */
  const x2 = x1 + bw + mellan;
  ctx.fillStyle = '#EAF2F6'; ctx.strokeStyle = '#3E5A6B'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x2, y, bw, bh, u * 0.012); ctx.fill(); ctx.stroke();
  const cx = x2 + bw / 2, cy = y + bh * 0.52, s = Math.min(bw, bh) * 0.26;
  ctx.strokeStyle = '#4A7A96'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - s, cy - s * 0.3); ctx.lineTo(cx, cy - s * 0.9);
  ctx.lineTo(cx + s, cy - s * 0.3); ctx.lineTo(cx + s, cy + s * 0.7);
  ctx.lineTo(cx, cy + s * 1.3); ctx.lineTo(cx - s, cy + s * 0.7);
  ctx.closePath(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - s, cy - s * 0.3); ctx.lineTo(cx, cy + s * 0.3);
  ctx.lineTo(cx + s, cy - s * 0.3);
  ctx.moveTo(cx, cy + s * 0.3); ctx.lineTo(cx, cy + s * 1.3);
  ctx.stroke();
  streckad(cx - s, cy + s * 0.7, cx + s, cy + s * 0.7, '#8AA6B4');
  text('digital modell', x2 + bw / 2, y + bh + u * 0.075, u * 0.050, '#3E5A6B');

  text('samma lösning, tre sätt att visa den', w / 2, h * 0.92, u * 0.046, '#5A4A34');
}

function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = '';
  const rad = $('#svar');
  rad.innerHTML = '';
  u.svar.forEach(function (text, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'svar';
    b.dataset.k = String(k);
    b.textContent = text;
    b.addEventListener('click', function () { tryck(k, b); });
    rad.appendChild(b);
  });
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(k, b) {
  if (S.klar) return;
  const u = uppgift();
  if (k === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    b.classList.add('ratt');
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    layout();
    visaNasta();
    return;
  }
  S.fel += 1;
  b.classList.add('felval');
  setTimeout(function () { b.classList.remove('felval'); }, 600);
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  Array.prototype.forEach.call(document.querySelectorAll('.svar'), function (x) { x.disabled = true; });
  const ratt = document.querySelector('.svar[data-k="' + u.ratt + '"]');
  if (ratt) ratt.classList.add('pulse');
  visaPrickar();
  layout();
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () { if (S.klar) stegaVidare(); });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.niva + 1);
    }
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
