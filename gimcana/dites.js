// Prova de dites de la Gimcana de Nadal: es mostra com comença cada dita i es tria el final entre tres.
// Quan s'encerta, surt la dita sencera i què vol dir. Es desa al navegador quines s'han encertat,
// per no perdre-ho si es tanca la pàgina.
(() => {
  const P = window.PROVA, llista = document.getElementById('llista');
  if (!P || !llista) return;
  const total = P.dites.length, clau = 'cantabingo-gimcana-prova-' + P.id;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const llegeix = () => {
    try { const v = JSON.parse(localStorage.getItem(clau) || '[]'); return Array.isArray(v) ? v.filter(n => Number.isInteger(n) && n >= 0 && n < total) : []; } catch (e) { return []; }
  };
  const fetes = new Set(llegeix());
  const desa = () => { try { localStorage.setItem(clau, JSON.stringify([...fetes])); } catch (e) { /* navegació privada: no es desa */ } };

  const comptador = document.getElementById('comptador'), estrelles = document.getElementById('estrelles'), final = document.getElementById('final');
  for (let i = 0; i < total; i++) { const s = document.createElement('i'); s.textContent = '★'; estrelles.appendChild(s); }

  function marcador(celebra) {
    const n = fetes.size, acabada = n === total;
    comptador.textContent = acabada ? `Prova superada! ${n} de ${total}` : `Encertades: ${n} de ${total}`;
    [...estrelles.children].forEach((s, i) => s.classList.toggle('on', i < n));
    document.body.classList.toggle('superada', acabada);
    final.hidden = !acabada;
    if (acabada && celebra) { if (window.gimcanaConfeti) gimcanaConfeti(); final.scrollIntoView({behavior: quiet ? 'auto' : 'smooth', block: 'center'}); }
  }

  P.dites.forEach((d, k) => {
    const targeta = document.createElement('section'); targeta.className = 'endevinalla dita';
    targeta.setAttribute('aria-labelledby', 'dita-' + k);
    const cap = document.createElement('div'); cap.className = 'cap';
    const num = document.createElement('span'); num.className = 'num'; num.textContent = k + 1;
    const tit = document.createElement('span'); tit.id = 'dita-' + k; tit.textContent = 'Dita ' + (k + 1);
    const estat = document.createElement('span'); estat.className = 'estat'; estat.setAttribute('aria-hidden', 'true');
    cap.append(num, tit, estat);
    const inici = document.createElement('p'); inici.className = 'dita-inici'; inici.textContent = d.inici + ' …';
    const opcions = document.createElement('div'); opcions.className = 'opcions'; opcions.setAttribute('role', 'group');
    opcions.setAttribute('aria-label', 'Com acaba la dita ' + (k + 1) + '?');
    // El final bo no surt sempre al mateix lloc, però sí igual a tots els mòbils
    const finals = [...d.trampes]; finals.splice((k * 2 + 1) % (finals.length + 1), 0, d.final);
    const msg = document.createElement('p'); msg.className = 'msg'; msg.setAttribute('role', 'status');
    const sencera = document.createElement('p'); sencera.className = 'dita-sencera'; sencera.hidden = true; sencera.textContent = '«' + d.inici + ' ' + d.final + '»';
    const significat = document.createElement('p'); significat.className = 'significat'; significat.hidden = true;
    const que = document.createElement('b'); que.textContent = 'Què vol dir? ';
    significat.append(que, d.significat);

    const encerta = celebra => {
      targeta.classList.remove('malament'); targeta.classList.add('feta');
      opcions.hidden = true; inici.hidden = true; sencera.hidden = false; significat.hidden = false;
      estat.textContent = '★'; msg.textContent = 'Correcte!';
      if (!fetes.has(k)) { fetes.add(k); desa(); }
      marcador(celebra);
    };
    finals.forEach(f => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'opcio'; b.textContent = '… ' + f;
      b.addEventListener('click', () => {
        if (targeta.classList.contains('feta') || b.classList.contains('no')) return;
        if (f === d.final) { encerta(true); return; }
        b.classList.add('no'); b.setAttribute('aria-disabled', 'true');
        targeta.classList.remove('malament'); void targeta.offsetWidth; targeta.classList.add('malament');
        msg.textContent = 'Encara no. Torneu-ho a provar.';
      });
      opcions.appendChild(b);
    });
    targeta.append(cap, inici, opcions, sencera, significat, msg);
    llista.appendChild(targeta);
    if (fetes.has(k)) encerta(false);
  });
  marcador(false);

  document.getElementById('reiniciar').addEventListener('click', () => {
    if (!confirm('Segur que voleu esborrar les respostes i tornar a començar?')) return;
    try { localStorage.removeItem(clau); } catch (e) { /* res a esborrar */ }
    location.reload();
  });
})();
