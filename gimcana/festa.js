// Confeti per celebrar que s'ha acabat una prova de la Gimcana de Nadal. No fa res si el mòbil demana menys moviment.
window.gimcanaConfeti = () => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
};
