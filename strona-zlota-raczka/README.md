# Strona: Złota Rączka Jawor

Strona to zwykłe pliki HTML i CSS. Nie potrzebuje serwera, bazy danych ani WordPressa.

- `index.html` – treść strony
- `style.css` – wygląd
- `favicon.svg` – ikonka w karcie przeglądarki
- `robots.txt` – informacja dla Google
- `cennik-rynek-2026.md` – skąd wzięły się ceny (ze źródłami)

## 1. Do uzupełnienia

Wszystko w `[nawiasach kwadratowych]` w `index.html`:

- [ ] `[TELEFON]` – 9 cyfr bez spacji w linkach (np. `600100200`), w tekście może być ze spacjami
- [ ] `[EMAIL]`, `[IMIĘ NAZWISKO]`, `[NIP]`
- [ ] Opłata za dojazd poza Jawor i próg darmowego dojazdu
- [ ] Zatwierdzić albo poprawić ceny w sekcji Cennik
- [ ] Elektryka: zostawić tylko z uprawnieniami SEP
- [ ] Kilka zdań o sobie
- [ ] Zdjęcie własne + 3–6 zdjęć przed/po (folder `zdjecia/`)
- [ ] Faktura / rachunek, zwolnienie z VAT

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

1. **Netlify** lub **Cloudflare Pages**: przeciągasz folder na stronę i od razu masz adres typu `zlotaraczka-jawor.netlify.app`. Potem podpinasz kupioną domenę. Certyfikat HTTPS jest w cenie.
2. **GitHub Pages**: wymaga osobnego repozytorium (to obecne zawiera bota do Metaculusa).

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
