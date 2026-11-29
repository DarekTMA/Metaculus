// Test strony: `node build.mjs && node test.mjs` (Node 18+, bez instalowania czegokolwiek).
// Pilnuje rzeczy, które łatwo zepsuć przy kolejnych zmianach.
// `node test.mjs --gotowa` dodatkowo sprawdza, że nie zostały żadne [NAWIASY] do uzupełnienia.
import { readFileSync, existsSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const dir = new URL('./public/', import.meta.url);
const read = (f) => readFileSync(new URL(f, dir), 'utf8');
const pages = ['index.html', 'dziekuje.html', 'polityka-prywatnosci.html'];
const index = read('index.html');

test('dane dla Google (JSON-LD) są poprawne', () => {
  const m = index.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(m, 'brak JSON-LD');
  const d = JSON.parse(m[1]);
  assert.equal(d['@type'], 'HomeAndConstructionBusiness');
  assert.equal(d.address.addressLocality, 'Jawor');
  assert.ok(!('streetAddress' in d.address), 'firma bez lokalu: nie podajemy ulicy');
  const obszar = d.areaServed.map((a) => a.name);
  assert.ok(obszar.includes('Jawor'));
});

test('Legnica i Strzegom nie występują nigdzie na stronie', () => {
  for (const f of pages) assert.doesNotMatch(read(f), /Legnic|Strzegom/i, f);
});

test('cennik ma podstawowe stawki', () => {
  assert.match(index, /id="cennik"/);
  assert.match(index, /od 120 zł/);
  assert.match(index, /90 zł/);
});

test('formularz działa z Netlify Forms', () => {
  assert.match(index, /<form[^>]*name="zgloszenie"[^>]*data-netlify="true"/);
  assert.match(index, /<input type="hidden" name="form-name" value="zgloszenie">/);
  assert.match(index, /netlify-honeypot="pole-bot"/);
  assert.match(index, /enctype="multipart\/form-data"/);
  assert.match(index, /name="zgoda" required/);
});

test('wszystkie lokalne linki i pliki istnieją', () => {
  for (const f of pages) {
    const bezKomentarzy = read(f).replace(/<!--[\s\S]*?-->/g, "");
    for (const [, href] of bezKomentarzy.matchAll(/(?:href|src)="([^"#:]+?)"/g)) {
      const plik = href === '/' ? 'index.html' : href.replace(/^\//, '');
      assert.ok(existsSync(new URL(plik, dir)), `${f}: brak pliku ${href}`);
    }
  }
});

test('każda strona ma tytuł, język i viewport', () => {
  for (const f of pages) {
    const h = read(f);
    assert.match(h, /<html lang="pl">/, f);
    assert.match(h, /<title>[^<]{10,}<\/title>/, f);
    assert.match(h, /name="viewport"/, f);
  }
});

test('budowanie nie zostawiło pól {{...}}', () => {
  for (const f of pages) assert.doesNotMatch(read(f), /\{\{[A-Z_]+\}\}/, f);
});

test('kalkulator ma te same ceny co cennik', () => {
  const m = index.match(/<script id="kalk-dane" type="application\/json">([\s\S]*?)<\/script>/);
  assert.ok(m, 'brak danych kalkulatora');
  const k = JSON.parse(m[1]);
  assert.ok(k.pozycje.length >= 10, 'za mało pozycji w kalkulatorze');
  const cennik = index.slice(index.indexOf('id="cennik"'), index.indexOf('id="wycena"'));
  for (const p of k.pozycje) {
    const cena = Number.isInteger(p.od) ? String(p.od) : p.od.toFixed(2).replace('.', ',');
    assert.match(cennik, new RegExp(`<td>${p.n.replace(/[()]/g, '\\$&')}[^<]*</td><td>od ${cena} zł`), `cennik: ${p.n}`);
  }
  assert.match(cennik, new RegExp(`od ${k.wizyta} zł`), 'minimalna wizyta');
  assert.ok(existsSync(new URL('kalkulator.js', dir)), 'brak kalkulator.js');
});

if (process.argv.includes('--gotowa')) {
  test('nie zostały żadne [POLA] do uzupełnienia', () => {
    for (const f of pages) {
      const pola = [...new Set(read(f).match(/\[[A-ZĄĆĘŁŃÓŚŹŻa-ząćęłńóśźż][^\]\n]{1,80}\]/g) || [])];
      assert.deepEqual(pola, [], `${f}: do uzupełnienia ${pola.join(', ')}`);
    }
  });
}
