# Strona: Złota Rączka Jawor

Strona to zwykłe pliki HTML i CSS na Netlify, tak jak przy CukrKrok. Nie potrzebuje bazy danych ani WordPressa.

**Do internetu idzie tylko folder `public/`:**
- `index.html` – strona główna z cennikiem i formularzem
- `dziekuje.html` – strona po wysłaniu formularza
- `polityka-prywatnosci.html` – wymagana przez RODO, bo formularz zbiera dane
- `style.css`, `favicon.svg`, `robots.txt`

**Zostaje prywatne:**
- `netlify.toml` – ustawienia Netlify
- `test.mjs` – test strony: `node test.mjs`; przed publikacją `node test.mjs --gotowa` (pokazuje, co jeszcze jest w nawiasach)
- `druk/ulotka-a6.pdf` – ulotka do skrzynek, 4 sztuki na kartce A4
- `teksty-do-wklejenia.md` – opis do wizytówki Google, SMS z prośbą o opinię, post na Facebooka, ogłoszenie OLX, plan reklamy
- `cennik-rynek-2026.md` – skąd wzięły się ceny (ze źródłami)

## 1. Do uzupełnienia

Wszystko w `[nawiasach kwadratowych]` w plikach z `public/` i w ulotce (`druk/ulotka-a6.html`):

- [ ] `[TELEFON]` – 9 cyfr bez spacji w linkach (np. `600100200`), w tekście może być ze spacjami
- [ ] `[EMAIL]`, `[IMIĘ NAZWISKO]`, `[NIP]`
- [ ] Opłata za dojazd poza Jawor i próg darmowego dojazdu
- [ ] Zatwierdzić albo poprawić ceny w sekcji Cennik
- [ ] Elektryka: zostawić tylko z uprawnieniami SEP
- [ ] Kilka zdań o sobie
- [ ] Zdjęcie własne + 3–6 zdjęć przed/po (folder `zdjecia/`)
- [ ] Faktura / rachunek, zwolnienie z VAT
- [ ] Polityka prywatności: podstawa przekazania danych do Netlify (z umowy DPA w panelu) i data uruchomienia

## 2. Domena

Na dzień 29.11.2026 te adresy były wolne (sprawdzone w rejestrze NASK):

| Domena | Uwagi |
|---|---|
| **zlotaraczkajawor.pl** | najlepsza: dokładnie to, co ludzie wpisują w Google |
| zlota-raczka-jawor.pl | to samo z myślnikami, trudniej podyktować przez telefon |
| fachowiecjawor.pl | krótka, łatwa do zapamiętania |
| naprawyjawor.pl | krótka, szeroka |
| majsterjawor.pl | swojska |

Domena .pl kosztuje zwykle kilka–kilkanaście zł w pierwszym roku, a odnowienie ok. 50–150 zł rocznie, zależnie od rejestratora (np. OVH, home.pl, nazwa.pl, cyber_Folks). Przed zakupem sprawdź cenę odnowienia, bo promocje dotyczą tylko pierwszego roku.

Po zakupie odkomentuj w `index.html` linie `canonical` i `og:url`, a w `robots.txt` linię `Sitemap`.

## 3. Hosting (za darmo)

**Netlify** (jak przy CukrKrok):
1. Najlepiej załóż osobne repozytorium, np. `DarekTMA/zlota-raczka`, i przenieś do niego ten folder. To obecne zawiera bota do Metaculusa.
2. W Netlify: Add new site → Import from GitHub → wybierz repozytorium. Ustawienia z `netlify.toml` wczytają się same.
3. Strona od razu działa pod adresem typu `zlotaraczka-jawor.netlify.app`. Każde wypchnięcie zmian aktualizuje ją automatycznie.
4. **Formularz:** w Netlify → Forms → włącz wykrywanie formularzy, a w Notifications dodaj powiadomienie e-mail na swój adres. Darmowy plan obejmuje 100 zgłoszeń miesięcznie.
5. Po zakupie domeny: Domain management → Add domain. HTTPS włącza się sam.

Na szybko, bez GitHuba: Netlify Drop (app.netlify.com/drop) → przeciągnij folder `public/`. Formularz też zadziała.

## 4. Wizytówka Google (najważniejsze dla klientów z Jawora)

Większość zleceń „złota rączka Jawor” przyjdzie z Map Google, a nie ze strony. Kolejność:

- [ ] Załóż profil na business.google.com
- [ ] Nazwa: dokładnie taka jak w szyldzie/na fakturze, np. „Złota Rączka Jawor [Imię Nazwisko]”. Nie dopisuj słów kluczowych, których nie ma w prawdziwej nazwie, bo Google może zawiesić profil
- [ ] Typ: **firma usługowa bez lokalu** – ukryj adres domowy, ustaw obszar obsługi: Jawor, Bolków, gminy Męcinka, Mściwojów, Paszowice, Wądroże Wielkie
- [ ] Kategoria główna: „Złota rączka”, dodatkowe tylko te, które naprawdę wykonujesz
- [ ] Telefon i godziny takie same jak na stronie
- [ ] Usługi z cenami jak w cenniku
- [ ] 10+ zdjęć z prawdziwych zleceń, potem regularnie nowe
- [ ] Po każdym zleceniu poproś klienta o opinię (link z profilu wyślij SMS-em). Odpowiadaj na każdą opinię
- [ ] Ten sam wpis w **Bing Places**, a także na Facebooku i w grupach „Jawor – ogłoszenia”, z identycznym telefonem i nazwą

Czego nie robić: nie kupuj ani nie wymyślaj opinii, nie zakładaj drugiego profilu, nie wpisuj w obszar miejscowości, do których nie jeździsz, i nie twórz podstron „złota rączka [miasto]” dla miejscowości, w których nie pracujesz.

## Podgląd lokalnie

Otwórz `index.html` w przeglądarce (dwuklik).
