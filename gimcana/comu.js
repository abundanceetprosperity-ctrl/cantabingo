// Portada de la gimcana i full de codis QR: marca les proves ja superades en aquest mòbil i activa el botó d'imprimir.
(() => {
  document.querySelectorAll('[data-prova]').forEach(a => {
    let fetes = [];
    try { fetes = JSON.parse(localStorage.getItem('cantabingo-gimcana-prova-' + a.dataset.prova) || '[]'); } catch (e) { /* sense dades */ }
    const estat = a.querySelector('.prova-estat'), total = Number(a.dataset.total || 8), n = Array.isArray(fetes) ? fetes.length : 0;
    if (!estat || !n) return;
    estat.textContent = n >= total ? (a.dataset.fet || 'Superada ✓') : `${n} de ${total}`;
    estat.classList.toggle('feta', n >= total);
  });
  const imprimir = document.getElementById('imprimir');
  if (imprimir) imprimir.addEventListener('click', () => window.print());
})();
