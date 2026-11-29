// Kalkulator wyceny. Ceny pochodzą z dane.json (wstawiane przez build.mjs), więc zawsze zgadzają się z cennikiem.
(function () {
  var el = document.getElementById('kalk-dane');
  var sekcja = document.getElementById('wycena');
  if (!el || !sekcja) return;
  var D = JSON.parse(el.textContent);
  var lista = document.getElementById('calc-list');
  var zl = function (n) { return Math.round(n).toLocaleString('pl-PL') + ' zł'; };

  // Lista prac pogrupowana jak w cenniku
  var grupa = null, html = '';
  D.pozycje.forEach(function (p, i) {
    if (p.g !== grupa) { if (grupa) html += '</fieldset>'; grupa = p.g; html += '<fieldset><legend>' + p.g + '</legend>'; }
    var m2 = p.j === 'm²';
    html += '<div class="calc__row">' +
      '<label><input type="checkbox" data-i="' + i + '"> ' + p.n + '</label>' +
      '<span class="calc__qty"><input type="number" min="1" step="1" value="' + (m2 ? 20 : 1) + '" data-q="' + i + '" aria-label="Ilość: ' + p.n + '" disabled> ' + (m2 ? 'm²' : 'szt.') + '</span>' +
      '</div>';
  });
  lista.innerHTML = html + '</fieldset>';
  sekcja.hidden = false;

  var gdzie = document.getElementById('calc-gdzie');
  var total = document.getElementById('calc-total');
  var note = document.getElementById('calc-note');
  var sms = document.getElementById('calc-sms');
  var doFormularza = document.getElementById('calc-form');
  var mini = document.querySelector('#calc-mini b');
  var wybrane = [];

  function licz() {
    wybrane = [];
    var suma = 0;
    lista.querySelectorAll('input[type=checkbox]').forEach(function (c) {
      var i = +c.dataset.i, q = lista.querySelector('[data-q="' + i + '"]');
      q.disabled = !c.checked;
      if (!c.checked) return;
      var p = D.pozycje[i], ile = Math.max(1, +q.value || 1);
      var koszt = Math.max(p.od * ile, p.min);
      suma += koszt;
      wybrane.push(p.n + (ile > 1 || p.j === 'm²' ? ' – ' + ile + (p.j === 'm²' ? ' m²' : ' szt.') : ''));
    });
    if (!wybrane.length) {
      total.textContent = '–'; mini.textContent = '–'; note.textContent = 'Zaznacz co najmniej jedną pracę.';
      sms.setAttribute('aria-disabled', 'true'); doFormularza.disabled = true; return;
    }
    var praca = Math.max(suma, D.wizyta);
    var dojazd = gdzie.value === '1' && praca < D.darmowyOd ? D.dojazd : 0;
    total.textContent = 'od ' + zl(praca + dojazd);
    mini.textContent = total.textContent;
    var uwagi = [];
    if (suma < D.wizyta) uwagi.push('Minimalna wizyta to ' + zl(D.wizyta) + ' i obejmuje godzinę pracy, więc możesz dorzucić coś jeszcze.');
    if (dojazd) uwagi.push('W tym dojazd ' + zl(dojazd) + ' (gratis od ' + zl(D.darmowyOd) + ').');
    else if (gdzie.value === '1') uwagi.push('Dojazd gratis.');
    note.textContent = uwagi.join(' ') || 'Robocizna, bez materiałów.';
    sms.removeAttribute('aria-disabled'); doFormularza.disabled = false;
    var tekst = 'Dzień dobry, proszę o wycenę (' + gdzie.options[gdzie.selectedIndex].text + '):\n- ' + wybrane.join('\n- ') + '\nKalkulator na stronie: ' + total.textContent;
    sms.href = 'sms:+48' + D.tel + '?body=' + encodeURIComponent(tekst);
    sms.dataset.tekst = tekst;
  }

  lista.addEventListener('change', licz);
  lista.addEventListener('input', licz);
  gdzie.addEventListener('change', licz);
  sms.addEventListener('click', function (e) { if (!wybrane.length) e.preventDefault(); });
  doFormularza.addEventListener('click', function () {
    var opis = document.getElementById('f-opis');
    var miejsce = document.getElementById('f-miejsce');
    if (opis) opis.value = '- ' + wybrane.join('\n- ') + '\n(Kalkulator: ' + total.textContent + ')';
    if (miejsce && gdzie.value === '1' && miejsce.value === 'Jawor') miejsce.value = '';
    document.getElementById('kontakt').scrollIntoView();
    (miejsce && !miejsce.value ? miejsce : document.getElementById('f-imie')).focus({ preventScroll: true });
  });
  licz();
})();
