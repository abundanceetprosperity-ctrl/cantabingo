// Prova de taral·lejar de la Gimcana de Nadal: mostra les cançons d'una en una, només a qui taral·leja,
// i compta les que l'equip endevina. Es desa al navegador per no perdre-ho si es tanca la pàgina.
(() => {
  const P = window.PROVA, $ = id => document.getElementById(id);
  if (!P || !$('joc')) return;
  const S = P.cancons, total = S.length, clau = 'cantabingo-gimcana-prova-' + P.id;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let resultats = [];
  try { const v = JSON.parse(localStorage.getItem(clau) || '[]'); if (Array.isArray(v)) resultats = v.filter(x => x === 'ok' || x === 'no').slice(0, total); } catch (e) { /* sense dades */ }
  const desa = () => { try { localStorage.setItem(clau, JSON.stringify(resultats)); } catch (e) { /* navegació privada: no es desa */ } };
  const encerts = () => resultats.filter(x => x === 'ok').length;
  const idiomes = {'Català': 'ca', 'Castellà': 'es', 'Anglès': 'en'};

  const punts = $('punts');
  for (let k = 0; k < total; k++) punts.appendChild(document.createElement('i'));

  function pinta(celebra) {
    const i = resultats.length, acabada = i >= total;
    [...punts.children].forEach((p, k) => { p.className = k < i ? resultats[k] : (k === i ? 'ara' : ''); });
    $('comptador').textContent = acabada ? `Prova acabada · ${encerts()} encerts` : `Cançó ${i + 1} de ${total} · Encerts: ${encerts()}`;
    document.body.classList.toggle('superada', acabada);
    $('joc').hidden = acabada; $('final').hidden = !acabada;
    if (acabada) {
      $('final-punts').textContent = `${encerts()} encerts de ${total}`;
      const llista = $('final-llista'); llista.replaceChildren();
      S.forEach((c, k) => {
        const li = document.createElement('li'); li.className = resultats[k];
        const marca = document.createElement('span'); marca.className = 'marca'; marca.textContent = resultats[k] === 'ok' ? '✓' : '–';
        marca.setAttribute('aria-label', resultats[k] === 'ok' ? 'Encertada' : 'Passada');
        const t = document.createElement('span'); t.textContent = c.titol;
        const id = document.createElement('small'); id.textContent = c.idioma;
        li.append(marca, t, id); llista.appendChild(li);
      });
      if (celebra) { if (window.gimcanaConfeti) gimcanaConfeti(); $('final').scrollIntoView({behavior: quiet ? 'auto' : 'smooth', block: 'start'}); }
      return;
    }
    const c = S[i];
    $('num').textContent = `Cançó ${i + 1} de ${total}`;
    const id = $('idioma'); id.textContent = 'En ' + c.idioma.toLowerCase(); id.className = 'idioma idioma-' + (idiomes[c.idioma] || 'altre');
    const canco = $('canco'); canco.textContent = '?'; canco.classList.add('amagada');
    $('veure').hidden = false; $('resposta').hidden = true;
  }

  $('veure').addEventListener('click', () => {
    const canco = $('canco'); canco.textContent = S[resultats.length].titol; canco.classList.remove('amagada');
    $('veure').hidden = true; $('resposta').hidden = false; $('encertada').focus({preventScroll: true});
  });
  const respon = r => {
    if (resultats.length >= total) return;
    resultats.push(r); desa();
    const joc = $('joc'); joc.classList.remove('passa'); void joc.offsetWidth; joc.classList.add('passa');
    pinta(resultats.length >= total);
    if (resultats.length < total) $('veure').focus({preventScroll: true});
  };
  $('encertada').addEventListener('click', () => respon('ok'));
  $('passem').addEventListener('click', () => respon('no'));
  const reinicia = () => { resultats = []; try { localStorage.removeItem(clau); } catch (e) { /* res a esborrar */ } pinta(false); scrollTo({top: 0, behavior: quiet ? 'auto' : 'smooth'}); };
  $('tornar-final').addEventListener('click', reinicia);
  $('reiniciar').addEventListener('click', () => { if (confirm('Segur que voleu esborrar els encerts i tornar a començar?')) reinicia(); });
  pinta(false);
})();
