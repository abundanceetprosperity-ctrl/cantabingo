// Proves d'endevinalles de la Gimcana de Nadal.
// Cada prova defineix window.PROVA al seu dades.js; aquí es pinten les endevinalles, es comproven
// les respostes i es desa al navegador quines s'han encertat, per no perdre-ho si es tanca la pàgina.
(() => {
  const P = window.PROVA, llista = document.getElementById('llista');
  if (!P || !llista) return;
  const total = P.endevinalles.length, clau = 'cantabingo-gimcana-prova-' + P.id;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const llegeix = () => {
    try { const v = JSON.parse(localStorage.getItem(clau) || '[]'); return Array.isArray(v) ? v.filter(n => Number.isInteger(n) && n >= 0 && n < total) : []; } catch (e) { return []; }
  };
  const fetes = new Set(llegeix());
  const desa = () => { try { localStorage.setItem(clau, JSON.stringify([...fetes])); } catch (e) { /* navegació privada: no es desa */ } };
  // Sense accents, majúscules ni signes, i sense l'article del davant: «El Tió» = «tio»
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(el|la|els|les|l|un|una|uns|unes|en|na|lo|los|las) /, '');

  const comptador = document.getElementById('comptador'), estrelles = document.getElementById('estrelles'), final = document.getElementById('final');
  for (let i = 0; i < total; i++) { const s = document.createElement('i'); s.textContent = '★'; estrelles.appendChild(s); }

  function confeti() {
    if (quiet) return;
    const capa = document.createElement('div'); capa.className = 'confeti'; capa.setAttribute('aria-hidden', 'true');
    const colors = ['#cbf36b', '#f2c25b', '#e5484d', '#45d483', '#ffffff', '#7fb2ff'];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement('i');
      c.style.setProperty('--x', Math.random() * 100 + '%'); c.style.setProperty('--c', colors[i % colors.length]);
      c.style.setProperty('--t', (2.2 + Math.random() * 1.8).toFixed(2) + 's'); c.style.setProperty('--d', (Math.random() * 0.6).toFixed(2) + 's');
      c.style.setProperty('--r', Math.round(Math.random() * 360) + 'deg');
      capa.appendChild(c);
    }
    document.body.appendChild(capa); setTimeout(() => capa.remove(), 5000);
  }

  function marcador(celebra) {
    const n = fetes.size, acabada = n === total;
    comptador.textContent = acabada ? `Prova superada! ${n} de ${total}` : `Encertades: ${n} de ${total}`;
    [...estrelles.children].forEach((s, i) => s.classList.toggle('on', i < n));
    document.body.classList.toggle('superada', acabada);
    final.hidden = !acabada;
    if (acabada && celebra) { confeti(); final.scrollIntoView({behavior: quiet ? 'auto' : 'smooth', block: 'center'}); }
  }

  function encerta(form, e, k, celebra) {
    form.classList.remove('malament'); form.classList.add('feta');
    const inp = form.querySelector('input'); inp.value = e.resposta; inp.readOnly = true;
    form.querySelector('.estat').textContent = '★';
    form.querySelector('.msg').textContent = 'Correcte!';
    if (!fetes.has(k)) { fetes.add(k); desa(); }
    marcador(celebra);
  }

  P.endevinalles.forEach((e, k) => {
    const form = document.createElement('form'); form.className = 'endevinalla'; form.noValidate = true;
    const cap = document.createElement('div'); cap.className = 'cap';
    const num = document.createElement('span'); num.className = 'num'; num.textContent = k + 1;
    const tit = document.createElement('span'); tit.textContent = 'Endevinalla ' + (k + 1);
    const estat = document.createElement('span'); estat.className = 'estat'; estat.setAttribute('aria-hidden', 'true');
    cap.append(num, tit, estat);
    const text = document.createElement('p'); text.className = 'text'; text.textContent = e.text;
    const fila = document.createElement('div'); fila.className = 'fila';
    const inp = document.createElement('input');
    Object.assign(inp, {type: 'text', placeholder: P.placeholder || 'Qui soc?', autocomplete: 'off', spellcheck: false, enterKeyHint: 'done'});
    inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('aria-label', 'Resposta a l\'endevinalla ' + (k + 1));
    const boto = document.createElement('button'); boto.className = 'comprovar'; boto.textContent = 'Comprovar';
    fila.append(inp, boto);
    const pista = document.createElement('button'); pista.type = 'button'; pista.className = 'pista'; pista.textContent = 'Veure una pista';
    const pistaText = document.createElement('p'); pistaText.className = 'pista-text'; pistaText.hidden = true; pistaText.textContent = 'Pista: ' + e.pista;
    const msg = document.createElement('p'); msg.className = 'msg'; msg.setAttribute('role', 'status');
    form.append(cap, text, fila, pista, pistaText, msg);

    pista.addEventListener('click', () => { pistaText.hidden = false; pista.hidden = true; });
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      if (form.classList.contains('feta')) return;
      const r = norm(inp.value);
      if (!r) { msg.textContent = 'Escriviu una resposta.'; inp.focus(); return; }
      if (e.accepta.includes(r)) { encerta(form, e, k, true); return; }
      form.classList.remove('malament'); void form.offsetWidth; form.classList.add('malament');
      msg.textContent = 'Encara no. Torneu-ho a provar.';
    });
    llista.appendChild(form);
    if (fetes.has(k)) encerta(form, e, k, false);
  });
  marcador(false);

  document.getElementById('reiniciar').addEventListener('click', () => {
    if (!confirm('Segur que voleu esborrar les respostes i tornar a començar?')) return;
    try { localStorage.removeItem(clau); } catch (e) { /* res a esborrar */ }
    location.reload();
  });
})();
