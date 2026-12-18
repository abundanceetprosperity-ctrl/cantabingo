// Prova «On són?» de la Gimcana de Nadal: cal trobar uns personatges amagats en un dibuix ple d'objectes.
// Les dades (personatges, objectes i tapes) són al dades.js de la prova. Es desa al navegador qui s'ha trobat.
(() => {
  const P = window.PROVA, escena = document.getElementById('escena');
  if (!P || !escena) return;
  const NS = 'http://www.w3.org/2000/svg';
  const total = P.personatges.length, clau = 'cantabingo-gimcana-prova-' + P.id;
  const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ids = P.personatges.map(p => p.id);
  const llegeix = () => {
    try { const v = JSON.parse(localStorage.getItem(clau) || '[]'); return Array.isArray(v) ? v.filter(id => ids.includes(id)) : []; } catch (e) { return []; }
  };
  const trobats = new Set(llegeix());
  const desa = () => { try { localStorage.setItem(clau, JSON.stringify([...trobats])); } catch (e) { /* navegació privada: no es desa */ } };

  // Atzar amb llavor fixa (mulberry32): el mateix dibuix a tots els mòbils
  let a = P.llavor >>> 0;
  const atzar = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const entre = (min, max) => min + atzar() * (max - min);
  const tria = llista => llista[Math.floor(atzar() * llista.length)];
  const n1 = v => Math.round(v * 10) / 10;

  // Objectes repartits en una graella amb sacsejada, perquè omplin tot el dibuix sense forats grans
  const W = P.amplada, H = P.alcada, tipus = Object.keys(P.objectes);
  const cols = Math.round(Math.sqrt(P.quantitat * W / H)), files = Math.ceil(P.quantitat / cols);
  const cw = W / cols, ch = H / files, objectes = [];
  for (let f = 0; f < files; f++) for (let c = 0; c < cols; c++) {
    const x = (c + 0.5) * cw + entre(-0.48, 0.48) * cw, y = (f + 0.5) * ch + entre(-0.48, 0.48) * ch;
    const col1 = tria(P.paleta); let col2 = tria(P.paleta); if (col2 === col1) col2 = tria(P.paleta);
    objectes.push(`<g transform="translate(${n1(x)},${n1(y)}) rotate(${Math.round(entre(-35, 35))}) scale(${n1(entre(0.85, 1.12) * 100) / 100})">${P.objectes[tria(tipus)](col1, col2)}</g>`);
  }
  for (let i = objectes.length - 1; i > 0; i--) { const j = Math.floor(atzar() * (i + 1)); [objectes[i], objectes[j]] = [objectes[j], objectes[i]]; }

  const personatges = P.personatges.map(p =>
    `<g class="t" data-id="${p.id}" transform="translate(${p.x},${p.y}) rotate(${p.gir})"><circle r="52" fill="#fff" fill-opacity="0"/>${P.dibuixos[p.id]}</g>`).join('');
  const tapes = P.tapes.map(([t, x, y, gir, c, d]) => `<g transform="translate(${x},${y}) rotate(${gir}) scale(0.72)">${P.objectes[t](c, d)}</g>`).join('');
  escena.innerHTML = `<svg xmlns="${NS}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dibuix ple d'objectes de Nadal amb ${total} personatges amagats"><rect width="${W}" height="${H}" fill="${P.fons}"/>${objectes.join('')}${personatges}<g pointer-events="none">${tapes}</g><g class="marques" pointer-events="none"></g></svg>`;
  const svg = escena.querySelector('svg'), marques = svg.querySelector('.marques');

  // Fitxes dels personatges que cal buscar
  const buscats = document.getElementById('buscats'), fitxes = {};
  P.personatges.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `<svg class="icona" xmlns="${NS}" viewBox="-50 -60 100 120" width="40" height="52" aria-hidden="true">${P.dibuixos[p.id]}</svg>`;
    const nom = document.createElement('span'); nom.textContent = p.nom; li.appendChild(nom);
    buscats.appendChild(li); fitxes[p.id] = li;
  });

  const comptador = document.getElementById('comptador'), estrelles = document.getElementById('estrelles'), final = document.getElementById('final');
  for (let i = 0; i < total; i++) { const s = document.createElement('i'); s.textContent = '★'; estrelles.appendChild(s); }

  function marcador(celebra) {
    const n = trobats.size, acabada = n === total;
    comptador.textContent = acabada ? 'Els heu trobat tots!' : `Trobats: ${n} de ${total}`;
    [...estrelles.children].forEach((s, i) => s.classList.toggle('on', i < n));
    document.body.classList.toggle('superada', acabada);
    final.hidden = !acabada;
    if (acabada && celebra) { if (window.gimcanaConfeti) gimcanaConfeti(); final.scrollIntoView({behavior: quiet ? 'auto' : 'smooth', block: 'center'}); }
  }

  const cercle = (x, y, r, classe) => {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r); c.setAttribute('class', classe);
    marques.appendChild(c); return c;
  };

  function troba(id, celebra) {
    const p = P.personatges.find(q => q.id === id);
    cercle(p.x, p.y, 60, 'halo' + (celebra ? '' : ' ja'));
    cercle(p.x, p.y, 60, 'cercle' + (celebra ? '' : ' ja'));
    fitxes[id].classList.add('trobat');
    fitxes[id].setAttribute('aria-label', p.nom + ': trobat');
    if (!trobats.has(id)) { trobats.add(id); desa(); }
    marcador(celebra);
  }

  svg.addEventListener('click', ev => {
    const t = ev.target.closest('.t');
    if (t) { if (!trobats.has(t.dataset.id)) troba(t.dataset.id, true); return; }
    // Toc fallat: un cercle petit que s'esvaeix allà on s'ha tocat
    const m = svg.getScreenCTM(); if (!m) return;
    const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
    const f = cercle(n1(pt.x), n1(pt.y), 22, 'falla');
    setTimeout(() => f.remove(), 650);
  });

  // Ampliar i reduir el dibuix mantenint el centre de la vista
  const mes = document.getElementById('ampliar'), menys = document.getElementById('reduir');
  let zoom = innerWidth < 600 ? 1.75 : 1;
  function amplia(nou) {
    const cx = (escena.scrollLeft + escena.clientWidth / 2) / escena.scrollWidth, cy = (escena.scrollTop + escena.clientHeight / 2) / escena.scrollHeight;
    zoom = Math.min(4, Math.max(1, nou));
    svg.style.width = zoom * 100 + '%';
    escena.scrollLeft = cx * escena.scrollWidth - escena.clientWidth / 2;
    escena.scrollTop = cy * escena.scrollHeight - escena.clientHeight / 2;
    mes.disabled = zoom >= 4; menys.disabled = zoom <= 1;
  }
  mes.addEventListener('click', () => amplia(zoom + 0.75));
  menys.addEventListener('click', () => amplia(zoom - 0.75));
  amplia(zoom);

  P.personatges.forEach(p => { if (trobats.has(p.id)) troba(p.id, false); });
  marcador(false);

  document.getElementById('reiniciar').addEventListener('click', () => {
    if (!confirm('Segur que voleu esborrar els personatges trobats i tornar a començar?')) return;
    try { localStorage.removeItem(clau); } catch (e) { /* res a esborrar */ }
    location.reload();
  });
})();
