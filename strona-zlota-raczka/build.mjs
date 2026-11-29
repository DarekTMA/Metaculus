// Buduje stronę z jednego pliku z danymi: `node build.mjs`
//   dane.json  ->  public/ (strona), druk/ulotka-a6.html, teksty-do-wklejenia.md
// Zdjęcia: wrzuć do src/zdjecia/ (ja.jpg = zdjęcie główne, pozostałe trafią do galerii).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync, existsSync, rmSync } from 'node:fs';

const D = JSON.parse(readFileSync(new URL('./dane.json', import.meta.url), 'utf8'));
const src = (f) => new URL(`./src/${f}`, import.meta.url);
const out = (f) => new URL(`./${f}`, import.meta.url);
const braki = new Set();

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pole = (wartosc, nazwa) => {
  if (wartosc === undefined || wartosc === null || String(wartosc).trim() === '') { braki.add(nazwa); return `[${nazwa}]`; }
  return esc(wartosc);
};
const zl = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace('.', ','));

// Telefon: link bez spacji, wyświetlanie w grupach po 3 cyfry
const cyfry = String(D.telefon || '').replace(/\D/g, '').replace(/^48(?=\d{9}$)/, '');
const TEL_LINK = cyfry || '[TELEFON]';
const TEL = cyfry ? cyfry.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3') : pole('', 'TELEFON');
const domena = String(D.domena || '').replace(/^https?:\/\//, '').replace(/\/.*$/, '');

const S = D.stawki;
const pozycje = D.cennik.map((g) => ({ ...g, pozycje: g.pozycje.filter((p) => !p.sep || D.uprawnienia_sep) }));
const cenaTekst = (p) => p.wycena ? 'wycena po zdjęciu'
  : `od ${zl(p.od)} zł${p.jedn === 'm²' ? '/m²' : p.pokaz_jedn ? '/szt.' : ''}`;
const nazwaTekst = (p) => p.min ? `${p.nazwa} (min. ${p.min} zł)` : p.nazwa;

const cennik = `  <section id="cennik" class="section section--alt">
    <div class="wrap">
      <h2>Cennik</h2>
      <p class="section__lead">Ceny dotyczą robocizny. Materiały i części rozliczam według paragonu albo kupujesz je sam. Przed rozpoczęciem pracy zawsze mówię, ile wyjdzie.</p>

      <div class="price-head">
        <div><span class="big">od ${S.wizyta_z_godzina} zł</span><span>wizyta do 1 godziny pracy</span></div>
        <div><span class="big">${S.kolejna_godzina} zł</span><span>każda kolejna godzina</span></div>
        <div><span class="big">${S.dojazd_jawor} zł</span><span>dojazd na terenie Jawora</span></div>
      </div>

      <div class="price-grid">
${pozycje.map((g) => `        <div class="price-card">
          <h3>${esc(g.grupa)}</h3>
          <table>
${g.pozycje.map((p) => `            <tr><td>${esc(nazwaTekst(p))}</td><td>${cenaTekst(p)}</td></tr>`).join('\n')}
          </table>
        </div>`).join('\n')}
      </div>

      <p class="muted small">Dojazd poza Jawor (Bolków, gminy Męcinka, Mściwojów, Paszowice, Wądroże Wielkie): ${D.dojazd_poza_jawor_zl} zł, a przy zleceniu od ${D.darmowy_dojazd_od_zl} zł gratis. Płatność gotówką, BLIK-iem lub przelewem po wykonaniu pracy.${D.zwolniony_z_vat ? ' Podane ceny są cenami końcowymi.' : ' Ceny zawierają VAT.'}</p>
    </div>
  </section>`;

// Kalkulator: dane z cennika trafiają do strony jako JSON, resztę robi mały skrypt.
const kalkDane = {
  wizyta: S.wizyta_z_godzina, dojazd: D.dojazd_poza_jawor_zl, darmowyOd: D.darmowy_dojazd_od_zl, tel: cyfry,
  pozycje: pozycje.flatMap((g) => g.pozycje.filter((p) => !p.wycena).map((p) => ({ g: g.grupa, n: p.nazwa, od: p.od, j: p.jedn, min: p.min || 0 }))),
};
const kalkulator = `  <section id="wycena" class="section" hidden>
    <div class="wrap">
      <h2>Policz cenę w 30 sekund</h2>
      <p class="section__lead">Zaznacz, co jest do zrobienia. Zobaczysz przybliżoną cenę i jednym kliknięciem wyślesz mi listę.</p>
      <div class="calc">
        <div class="calc__list" id="calc-list"></div>
        <a class="calc__mini" id="calc-mini" href="#calc-sum">Szacunkowo: <b>–</b> <span aria-hidden="true">↓</span></a>
        <aside class="calc__sum" id="calc-sum" aria-live="polite">
          <label for="calc-gdzie">Gdzie?</label>
          <select id="calc-gdzie">
            <option value="0">Jawor</option>
            <option value="1">Bolków lub gmina powiatu jaworskiego</option>
          </select>
          <p class="calc__label">Szacunkowo</p>
          <p class="calc__total" id="calc-total">–</p>
          <p class="calc__note" id="calc-note">Zaznacz co najmniej jedną pracę.</p>
          <a class="btn" id="calc-sms" href="#">Wyślij listę SMS-em</a>
          <button class="btn btn--ghost" type="button" id="calc-form">Przenieś do formularza</button>
          <p class="calc__fine">To wycena orientacyjna dla typowej pracy, bez materiałów. Dokładną cenę podam po zdjęciu lub na miejscu.</p>
        </aside>
      </div>
    </div>
  </section>
  <script id="kalk-dane" type="application/json">${JSON.stringify(kalkDane).replace(/</g, '\\u003c')}</script>
  <script src="kalkulator.js" defer></script>`;

// Zdjęcia
const zdjDir = src('zdjecia/');
const zdjecia = existsSync(zdjDir) ? readdirSync(zdjDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort() : [];
const glowne = zdjecia.find((f) => /^ja\./i.test(f));
const galeria = zdjecia.filter((f) => f !== glowne);

let O_MNIE = D.o_mnie ? esc(D.o_mnie) : (braki.add('O MNIE'), '<span class="note">[Napisz w dane.json → o_mnie 2–3 zdania: od ilu lat to robisz, czym zajmowałeś się wcześniej.]</span>');

const zmienne = {
  CANONICAL: domena ? `  <link rel="canonical" href="https://${domena}/">\n  <meta property="og:url" content="https://${domena}/">\n` : '',
  CENNIK: cennik,
  KALKULATOR: kalkulator,
  TEL, TEL_LINK,
  EMAIL: pole(D.email, 'EMAIL'),
  IMIE: pole(D.imie, 'IMIĘ'),
  IMIE_NAZWISKO: pole(D.imie_nazwisko, 'IMIĘ NAZWISKO'),
  NIP: pole(D.nip, 'NIP'),
  DOMENA: domena || pole('', 'DOMENA'),
  DOMENA_LUB_TEL: domena || 'Wyślij zdjęcie, podam cenę',
  WIZYTA: String(S.wizyta_z_godzina),
  GODZINA: String(S.kolejna_godzina),
  GODZINY: esc(D.godziny),
  O_MNIE,
  FAKTURY: D.wystawiam_faktury ? 'Tak, na życzenie wystawiam fakturę.' : 'Wystawiam rachunek za wykonaną pracę.',
  DATA: new Date().toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }),
};

function render(tekst) {
  tekst = tekst.replace(/<!--IF:sep-->([\s\S]*?)<!--\/IF-->/g, D.uprawnienia_sep ? '$1' : '');
  if (glowne) tekst = tekst.replace(/<div class="photo-placeholder">[\s\S]*?<\/div>/, `<img src="zdjecia/${glowne}" alt="${zmienne.IMIE} przy pracy" width="800" height="1000" class="hero__img">`);
  if (galeria.length) tekst = tekst.replace(/<span class="note">\[Wrzuć[^\]]*\]<\/span>/, '')
    .replace(/<div class="gallery">[\s\S]*?<\/div>\n/, `<div class="gallery">\n${galeria.map((f) => `        <img src="zdjecia/${f}" alt="Realizacja: ${esc(f.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' '))}" loading="lazy" width="800" height="600">`).join('\n')}\n      </div>\n`);
  return tekst.replace(/\{\{([A-Z_]+)\}\}/g, (_, k) => {
    if (!(k in zmienne)) throw new Error(`Nieznane pole {{${k}}}`);
    return zmienne[k];
  });
}

// Budowa
rmSync(out('public/'), { recursive: true, force: true });
mkdirSync(out('public/'), { recursive: true });
for (const f of ['index.html', 'dziekuje.html', 'polityka-prywatnosci.html']) writeFileSync(out(`public/${f}`), render(readFileSync(src(f), 'utf8')));
for (const f of ['style.css', 'favicon.svg', 'kalkulator.js']) copyFileSync(src(f), out(`public/${f}`));
if (zdjecia.length) { mkdirSync(out('public/zdjecia/'), { recursive: true }); for (const f of zdjecia) copyFileSync(src(`zdjecia/${f}`), out(`public/zdjecia/${f}`)); }
writeFileSync(out('public/robots.txt'), `User-agent: *\nAllow: /\n${domena ? `Sitemap: https://${domena}/sitemap.xml\n` : ''}`);
if (domena) writeFileSync(out('public/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>https://${domena}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n  <url><loc>https://${domena}/polityka-prywatnosci.html</loc></url>\n</urlset>\n`);
mkdirSync(out('druk/'), { recursive: true });
writeFileSync(out('druk/ulotka-a6.html'), render(readFileSync(src('ulotka-a6.html'), 'utf8')));
writeFileSync(out('teksty-do-wklejenia.md'), render(readFileSync(src('teksty-do-wklejenia.md'), 'utf8')));

console.log(`Zbudowano: public/ (${3 + zdjecia.length} plików stron i zdjęć), druk/ulotka-a6.html, teksty-do-wklejenia.md`);
console.log(braki.size ? `Do uzupełnienia w dane.json: ${[...braki].join(', ')}` : 'Wszystkie dane uzupełnione.');

// Podgląd online (`node build.mjs --podglad`): jedna strona z wbudowanym CSS i JS do szybkiego obejrzenia na telefonie.
if (process.argv.includes('--podglad')) {
  const P = (f) => new URL(`./podglad/${f}`, import.meta.url);
  mkdirSync(P(''), { recursive: true });
  const css = readFileSync(out('public/style.css'), 'utf8');
  const js = readFileSync(out('public/kalkulator.js'), 'utf8');
  const html = readFileSync(out('public/index.html'), 'utf8');
  const tytul = '<title>Złota Rączka Jawor</title>';
  const ld = html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/)[0];
  const body = html.slice(html.indexOf('<body>') + 6, html.lastIndexOf('</body>'))
    .replace('<script src="kalkulator.js" defer></script>', `<script>document.addEventListener('DOMContentLoaded',function(){${js}});</script>`)
    .replace(/<img src="favicon\.svg"/, `<img src="data:image/svg+xml;base64,${Buffer.from(readFileSync(out('public/favicon.svg'))).toString('base64')}"`);
  const baner = `<div style="background:#e8a33d;color:#1c1407;padding:8px 16px;font:600 14px system-ui;text-align:center">Podgląd roboczy strony. Dane w [nawiasach] uzupełnimy, formularz zacznie działać po publikacji na Netlify.</div>`;
  const formularz = `<script>document.addEventListener('submit',function(e){e.preventDefault();var b=e.target.querySelector('button');b.textContent='W podglądzie formularz nie wysyła (zadziała na Netlify)';});</script>`;
  writeFileSync(P('index.html'), `${tytul}\n<style>${css}</style>\n${ld}\n${baner}\n${body}\n${formularz}\n`);
  copyFileSync(out('public/polityka-prywatnosci.html'), P('polityka-prywatnosci.html'));
  copyFileSync(out('public/style.css'), P('style.css'));
  copyFileSync(out('public/favicon.svg'), P('favicon.svg'));
  console.log('Podgląd: podglad/index.html');
}
