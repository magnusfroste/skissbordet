/* verify.cjs – kontrollerar Skissbordets svarslogik, faktaunderlag och rösttäckning.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
require('./public/data.js');
const D = globalThis.LF;
const fel = [];

/* handskrivet facit, oberoende av data.js: det rätta svaret först i varje rad */
const FACIT = [
  ['Bredd och djup', 'Bredd och höjd', 'Höjd och djup'],
  ['Framifrån eller från sidan', 'Bara ovanifrån', 'Ingen av vyerna'],
  ['En kant som finns men är dold bakom materialet', 'En kant som ska sågas bort', 'Att föremålet är genomskinligt'],
  ['Höjden, för båda visar samma föremål', 'Bredden, för vyerna är lika breda', 'Ingenting, vyerna är oberoende av varandra'],
  ['Ovanifrån', 'Framifrån', 'Från sidan'],
  ['1,2 meter', '12 meter', '0,12 meter'],
  ['Höjden', 'Bredden', 'Ingenting, det räcker'],
  ['600 mm', '60 mm', '6000 mm'],
  ['Från vilken kant till vilken kant måttet gäller', 'Åt vilket håll man ska såga', 'Hur tung delen är'],
  ['Skissen är ritad i förminskad skala', 'Linjalen passar inte på papper', 'Måtten är bara en gissning'],
  ['En skiss på ett papper', 'En färdig fysisk modell i skala 1:10', 'En digital 3D-modell med alla mått'],
  ['En fysisk modell som du kan belasta', 'En skiss med mått', 'En text som beskriver bron'],
  ['En digital tredimensionell modell', 'En skiss framifrån', 'En fysisk modell i skala 1:1'],
  ['Ord som förklarar hur den fungerar och varför du valde så', 'Bara skissen, den säger allt', 'En bild på dig själv med bygget'],
  ['Så att någon annan kan förstå och bygga samma sak', 'För att arbetet ska ta längre tid', 'För att slippa prova om lösningen fungerar']
];

const alla = [];
D.nivaer.forEach((nv, ni) => {
  if (nv.uppgifter.length !== 5) fel.push(`nivå ${ni + 1}: ${nv.uppgifter.length} uppgifter, väntat 5`);
  nv.uppgifter.forEach((u, ui) => {
    alla.push(u);
    const i = ni * 5 + ui;
    if (u.svar.length !== 3) fel.push(`uppgift ${i + 1}: ${u.svar.length} svar`);
    if (new Set(u.svar).size !== u.svar.length) fel.push(`uppgift ${i + 1}: dubbelt svar`);
    if (!FACIT[i]) { fel.push(`uppgift ${i + 1}: saknar facit`); return; }
    if (u.svar[u.ratt] !== FACIT[i][0]) fel.push(`uppgift ${i + 1}: rätt svar är inte facits första (${FACIT[i][0]})`);
    if (!u.svar.includes(FACIT[i][0])) fel.push(`uppgift ${i + 1}: facits svar finns inte bland korten`);
    if (FACIT[i].length !== u.svar.length) fel.push(`uppgift ${i + 1}: facit och korten har olika många rader`);
    const ratt = u.svar[u.ratt];
    const q = u.q.toLowerCase();
    if (q.includes(ratt.toLowerCase())) fel.push(`uppgift ${i + 1}: svaret står i frågan`);
    if (!u.bra || u.bra.length < 25) fel.push(`uppgift ${i + 1}: förklaringen för kort`);
    if (!u.fel2 || u.fel2.length < 20) fel.push(`uppgift ${i + 1}: fel-förklaringen för kort`);
    if (!/^[A-ZÅÄÖ]/.test(u.q) || !u.q.trim().endsWith('?')) fel.push(`uppgift ${i + 1}: frågan är inte en fråga`);
  });
});
if (alla.length !== 15) fel.push(`antal uppgifter ${alla.length}, väntat 15`);

/* fakta som appen påstår, kontrollerade mot kända värden */
const text = alla.map((u) => u.bra + ' ' + u.fel2 + ' ' + u.svar.join(' ')).join(' ');
if (!/ovanifrån/i.test(text) || !/bredd och djup/i.test(text)) fel.push('ovanifrån-vyns mått saknas');
if (!/streckad/i.test(text) || !/dold/i.test(text)) fel.push('den streckade linjens betydelse saknas');
if (!/1000 millimeter är en meter/i.test(text)) fel.push('mm till m saknas');
if (!/1200 millimeter är 1,2 meter/i.test(text)) fel.push('1200 mm = 1,2 m saknas');
if (!/60 centimeter är 600 millimeter/i.test(text)) fel.push('60 cm = 600 mm saknas');
if (!/förminskad/i.test(text)) fel.push('skalan saknas');
if (!/hållfasthet/i.test(text)) fel.push('hållfasthetstestet saknas');
if (!/vridas/i.test(text)) fel.push('den digitala modellens vridning saknas');
if (!/dokumentation/i.test(text)) fel.push('dokumentationens syfte saknas');
/* varje nivå ska ha en egen scen */
const scener = D.nivaer.map((n) => n.scen);
if (new Set(scener).size !== 3) fel.push('nivåerna delar scen');

/* rösttäckning: varje mening appen säger ska ha en mp3-fil */
const stemmer = JSON.parse(fs.readFileSync(path.join(__dirname, 'stemmer.json'), 'utf8'));
const lines = fs.readFileSync(path.join(__dirname, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(lines.replace(/^window\.__ROST = /, '').replace(/;\s*$/, ''));
const sag = new Set(Object.values(D.FRASER));
D.nivaer.forEach((nv) => {
  sag.add(nv.intro); sag.add(nv.fel1);
  nv.uppgifter.forEach((u) => { sag.add(u.q); sag.add(u.bra); sag.add(u.fel2); });
});
sag.forEach((t) => { if (!ROST[t]) fel.push(`saknar mp3: ${t.slice(0, 60)}`); });
Object.keys(ROST).forEach((t) => { if (!sag.has(t)) fel.push(`mp3 utan mening: ${t.slice(0, 60)}`); });
if (stemmer.length !== Object.keys(ROST).length) fel.push('stemmer.json och lines.js är olika stora');
const mp3 = fs.readdirSync(path.join(__dirname, 'public/ljud')).filter((f) => f.endsWith('.mp3'));
Object.values(ROST).forEach((id) => { if (!mp3.includes(id + '.mp3')) fel.push(`fil saknas: ${id}.mp3`); });

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/data.js', 'public/ljud/rosten.js'].forEach((f) => {
  const txt = fs.readFileSync(path.join(__dirname, f), 'utf8');
  if (txt.includes('speechSynthesis')) fel.push(`${f} innehåller speechSynthesis`);
});

/* Lgr22-citatet ordagrant i index.html */
const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
const citat = 'Dokumentation av tekniska lösningar: skisser med vyer och måttangivelser, ord samt fysiska och digitala modeller.';
if (!html.includes(citat)) fel.push('Lgr22-citatet står inte ordagrant i index.html');
if (!html.includes('TK.4-6.3.4')) fel.push('Lgr22-koden saknas i index.html');
if (!html.includes('kotten.js')) fel.push('kotten.js saknas');

console.log(fel.length ? 'FEL:\n' + fel.join('\n') : `0 fel – ${alla.length} uppgifter, ${Object.keys(ROST).length} röster`);
process.exit(fel.length ? 1 : 0);
