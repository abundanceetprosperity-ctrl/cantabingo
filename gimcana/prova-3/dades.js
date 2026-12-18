// Gimcana de Nadal · Prova 3: «On són?». Vuit personatges de Nadal amagats en un dibuix ple d'objectes.
// Els personatges són sempre al mateix lloc; els objectes del voltant es reparteixen amb una llavor fixa,
// així el dibuix és igual a tots els mòbils.
(() => {
  const S = ' stroke="#2b2b2b" stroke-width="1.6"';
  const J = S + ' stroke-linejoin="round" stroke-linecap="round"';
  const R = ' stroke-linecap="round" stroke-linejoin="round"';
  const fosc = '#2b2b2b', vermell = '#d7263d', verd = '#1b7f4b', blau = '#2e6fbb', or = '#f4b942', taronja = '#ee7b30', marro = '#9a5b2e', pell = '#f2c29b';

  const personatges = {
    noel: `<rect x="-24" y="8" width="48" height="34" rx="10" fill="${vermell}"${S}/><rect x="-24" y="22" width="48" height="8" fill="${fosc}"${S}/><rect x="-6" y="21" width="12" height="10" fill="${or}"${S}/><rect x="-22" y="40" width="18" height="10" rx="4" fill="${fosc}"${S}/><rect x="4" y="40" width="18" height="10" rx="4" fill="${fosc}"${S}/><circle cx="0" cy="-12" r="18" fill="${pell}"${S}/><path d="M-20,-8 Q-24,22 0,26 Q24,22 20,-8 Q10,2 0,-4 Q-10,2 -20,-8Z" fill="#fff"${J}/><circle cx="-6" cy="-15" r="2.4" fill="${fosc}"/><circle cx="6" cy="-15" r="2.4" fill="${fosc}"/><circle cx="0" cy="-8" r="4" fill="#e79a86"${S}/><path d="M-20,-22 Q-4,-56 24,-36 L18,-24Z" fill="${vermell}"${J}/><rect x="-21" y="-27" width="41" height="9" rx="4" fill="#fff"${S}/><circle cx="26" cy="-35" r="6" fill="#fff"${S}/>`,
    mare: `<path d="M-28,46 L-14,4 L14,4 L28,46Z" fill="${vermell}"${J}/><rect x="-28" y="40" width="56" height="9" rx="4" fill="#fff"${S}/><path d="M-12,8 L0,44 L12,8Z" fill="#fff"${J}/><circle cx="0" cy="-34" r="11" fill="#d9d9e0"${S}/><circle cx="0" cy="-10" r="20" fill="#d9d9e0"${S}/><circle cx="0" cy="-7" r="16" fill="${pell}"${S}/><circle cx="-7" cy="-10" r="6" fill="none"${S}/><circle cx="7" cy="-10" r="6" fill="none"${S}/><path d="M-1,-10 L1,-10" fill="none"${S}${R}/><circle cx="-7" cy="-10" r="1.8" fill="${fosc}"${S}/><circle cx="7" cy="-10" r="1.8" fill="${fosc}"${S}/><path d="M-5,0 Q0,5 5,0" fill="none" stroke="${fosc}" stroke-width="1.8"${R}/><path d="M-16,4 L0,12 L16,4 L10,16 L-10,16Z" fill="${verd}"${J}/>`,
    ren: `<path d="M-10,-26 L-24,-48 M-18,-38 L-32,-38 M-20,-42 L-16,-52 M10,-26 L24,-48 M18,-38 L32,-38 M20,-42 L16,-52" fill="none" stroke="#6b3a17" stroke-width="5"${R}/><path d="M-24,-24 L-38,-18 L-20,-8Z" fill="${marro}"${J}/><path d="M24,-24 L38,-18 L20,-8Z" fill="${marro}"${J}/><rect x="-16" y="16" width="32" height="30" rx="10" fill="${marro}"${S}/><rect x="-15" y="42" width="10" height="8" rx="2" fill="${fosc}"${S}/><rect x="5" y="42" width="10" height="8" rx="2" fill="${fosc}"${S}/><ellipse cx="0" cy="-6" rx="22" ry="27" fill="${marro}"${S}/><ellipse cx="0" cy="8" rx="14" ry="11" fill="#d9a877" stroke="${fosc}" stroke-width="1.4"/><circle cx="-9" cy="-12" r="3" fill="${fosc}"/><circle cx="9" cy="-12" r="3" fill="${fosc}"/><circle cx="0" cy="6" r="6" fill="${fosc}"${S}/><rect x="-17" y="18" width="34" height="6" rx="3" fill="${verd}"${S}/><circle cx="0" cy="27" r="5" fill="${or}"${S}/>`,
    neu: `<circle cx="0" cy="24" r="25" fill="#fff"${S}/><circle cx="0" cy="-12" r="17" fill="#fff"${S}/><rect x="-16" y="-28" width="32" height="6" rx="2" fill="${fosc}"${S}/><rect x="-11" y="-48" width="22" height="21" rx="2" fill="${fosc}"${S}/><rect x="-11" y="-33" width="22" height="5" fill="${vermell}"/><circle cx="-6" cy="-16" r="2.4" fill="${fosc}"/><circle cx="6" cy="-16" r="2.4" fill="${fosc}"/><path d="M0,-11 L20,-7 L0,-5Z" fill="${taronja}"${J}/><path d="M-7,-3 Q0,2 7,-3" fill="none" stroke="${fosc}" stroke-width="2"${R}/><path d="M-17,1 Q0,10 17,1 L17,8 Q0,17 -17,8Z" fill="${blau}"${J}/><path d="M9,9 L18,30 L8,32 L3,11Z" fill="${blau}"${J}/><circle cx="0" cy="18" r="3" fill="${fosc}"${S}/><circle cx="0" cy="30" r="3" fill="${fosc}"${S}/><path d="M-23,14 L-40,2 M-34,6 L-38,-4 M23,14 L40,2 M34,6 L38,-4" fill="none" stroke="${marro}" stroke-width="3.5"${R}/>`,
    follet: `<rect x="-14" y="10" width="28" height="28" rx="6" fill="${verd}"${S}/><rect x="-13" y="36" width="10" height="14" rx="2" fill="${vermell}"${S}/><rect x="3" y="36" width="10" height="14" rx="2" fill="${vermell}"${S}/><path d="M-13,48 L-22,50 Q-22,42 -13,45Z" fill="${verd}"${J}/><path d="M13,48 L22,50 Q22,42 13,45Z" fill="${verd}"${J}/><path d="M-15,-12 L-33,-22 L-14,0Z" fill="${pell}"${J}/><path d="M15,-12 L33,-22 L14,0Z" fill="${pell}"${J}/><circle cx="0" cy="-7" r="17" fill="${pell}"${S}/><circle cx="-6" cy="-8" r="2.4" fill="${fosc}"/><circle cx="6" cy="-8" r="2.4" fill="${fosc}"/><path d="M-6,1 Q0,7 6,1" fill="none" stroke="${fosc}" stroke-width="1.8"${R}/><path d="M-18,-18 Q0,-54 28,-40 L16,-19Z" fill="${verd}"${J}/><rect x="-19" y="-23" width="37" height="8" rx="3" fill="${vermell}"${S}/><circle cx="29" cy="-39" r="5" fill="${or}"${S}/><path d="M-14,10 L-7,18 L0,10 L7,18 L14,10Z" fill="${vermell}"${J}/><rect x="-14" y="26" width="28" height="5" fill="${fosc}"${S}/>`,
    gingebre: `<path d="M-10,-12 L-34,-6 Q-40,4 -30,8 L-14,6 L-14,20 L-27,40 Q-24,52 -13,47 L0,30 L13,47 Q24,52 27,40 L14,20 L14,6 L30,8 Q40,4 34,-6 L10,-12Z" fill="#c47a35"${J}/><circle cx="0" cy="-24" r="19" fill="#c47a35"${S}/><circle cx="-7" cy="-27" r="2.8" fill="${fosc}"/><circle cx="7" cy="-27" r="2.8" fill="${fosc}"/><path d="M-8,-18 Q0,-10 8,-18" fill="none" stroke="#fff" stroke-width="2.6"${R}/><circle cx="0" cy="0" r="4" fill="${vermell}"${S}/><circle cx="0" cy="11" r="4" fill="${verd}"${S}/><circle cx="0" cy="22" r="4" fill="${vermell}"${S}/><path d="M-31,-3 q3,5 0,9 M31,-3 q-3,5 0,9 M-22,37 q5,0 7,7 M22,37 q-5,0 -7,7" fill="none" stroke="#fff" stroke-width="2.4"${R}/>`,
    tio: `<g transform="rotate(-6)"><rect x="-36" y="-8" width="66" height="32" rx="8" fill="#b7773f"${S}/><path d="M-36,-6 Q-12,-24 6,-6 L6,26 L-36,26Z" fill="${vermell}"${J}/><path d="M-28,-8 L-28,24 M-12,-13 L-12,24" fill="none" stroke="${or}" stroke-width="3"${R}/><ellipse cx="28" cy="8" rx="17" ry="20" fill="#e6b47a"${S}/><circle cx="22" cy="4" r="3" fill="${fosc}"${S}/><circle cx="34" cy="4" r="3" fill="${fosc}"${S}/><circle cx="28" cy="11" r="4" fill="${marro}"${S}/><path d="M20,17 Q28,23 36,17" fill="none" stroke="${fosc}" stroke-width="2"${R}/><path d="M12,-9 Q22,-40 46,-22 L44,-9Z" fill="${vermell}"${J}/><rect x="11" y="-15" width="35" height="7" rx="2" fill="${fosc}"${S}/><rect x="-30" y="24" width="8" height="16" rx="2" fill="${marro}"${S}/><rect x="-6" y="24" width="8" height="16" rx="2" fill="${marro}"${S}/><rect x="16" y="26" width="8" height="14" rx="2" fill="${marro}"${S}/></g>`,
    trencanous: `<rect x="-17" y="6" width="34" height="28" rx="3" fill="${blau}"${S}/><rect x="-14" y="32" width="11" height="18" fill="#fff"${S}/><rect x="3" y="32" width="11" height="18" fill="#fff"${S}/><rect x="-16" y="44" width="14" height="8" rx="2" fill="${fosc}"${S}/><rect x="2" y="44" width="14" height="8" rx="2" fill="${fosc}"${S}/><rect x="-26" y="8" width="8" height="24" rx="3" fill="${vermell}"${S}/><rect x="18" y="8" width="8" height="24" rx="3" fill="${vermell}"${S}/><path d="M-10,13 L10,13 M-10,21 L10,21" fill="none" stroke="${or}" stroke-width="3"${R}/><rect x="-14" y="-22" width="28" height="30" rx="3" fill="${pell}"${S}/><circle cx="-6" cy="-14" r="2.4" fill="${fosc}"/><circle cx="6" cy="-14" r="2.4" fill="${fosc}"/><path d="M-13,-7 Q-6,-12 0,-7 Q6,-12 13,-7 Q6,-2 0,-5 Q-6,-2 -13,-7Z" fill="${fosc}"${J}/><rect x="-11" y="-1" width="22" height="8" fill="#fff"${S}/><path d="M-4,-1 V7 M4,-1 V7" fill="none" stroke="${fosc}" stroke-width="1.2"${R}/><rect x="-16" y="-48" width="32" height="27" rx="3" fill="${vermell}"${S}/><rect x="-18" y="-25" width="36" height="5" fill="${or}"${S}/><path d="M0,-44 l4,8 l-4,8 l-4,-8Z" fill="${or}"${J}/>`,
  };

  // Objectes que omplen el dibuix. c i d són colors triats a l'atzar de la paleta.
  const objectes = {
    espelma: c => `<rect x="-9" y="-8" width="18" height="34" rx="3" fill="${c}"${S}/><path d="M0,-30 Q10,-16 0,-11 Q-10,-16 0,-30Z" fill="${taronja}"${J}/><rect x="-18" y="25" width="36" height="7" rx="3" fill="${or}"${S}/>`,
    grevol: () => `<path d="M0,4 Q-12,-18 -30,-10 Q-20,-2 -26,10 Q-10,8 0,4Z" fill="${verd}"${J}/><path d="M0,4 Q12,-18 30,-10 Q20,-2 26,10 Q10,8 0,4Z" fill="${verd}"${J}/><circle cx="-6" cy="6" r="7" fill="${vermell}"${S}/><circle cx="7" cy="6" r="7" fill="${vermell}"${S}/><circle cx="0" cy="-4" r="7" fill="${vermell}"${S}/>`,
    tambor: c => `<rect x="-22" y="-10" width="44" height="28" rx="4" fill="${c}"${S}/><ellipse cx="0" cy="-10" rx="22" ry="7" fill="#fff"${S}/><path d="M-20,-6 L-10,16 L0,-3 L10,16 L20,-6" fill="none" stroke="${or}" stroke-width="2.5"${R}/><path d="M-24,-30 L4,-10 M24,-30 L-4,-10" fill="none" stroke="${marro}" stroke-width="3.5"${R}/>`,
    bola: c => `<circle r="19" fill="#fff"${S}/><path d="M-17,-8 Q0,4 17,-8 M-17,9 Q0,20 17,9" fill="none" stroke="${c}" stroke-width="5"${R}/>`,
    tassa: c => `<rect x="-18" y="-8" width="32" height="32" rx="6" fill="${c}"${S}/><path d="M14,-1 Q30,2 14,15" fill="none" stroke="${fosc}" stroke-width="4"${R}/><path d="M-10,-15 q-6,-7 0,-14 M3,-15 q-6,-7 0,-14" fill="none" stroke="#8a8f99" stroke-width="2.5"${R}/><circle cx="-2" cy="9" r="6" fill="#fff"${S}/>`,
    guarniment: (c, d) => `<circle cx="0" cy="4" r="21" fill="${c}"${S}/><rect x="-6" y="-23" width="12" height="8" rx="2" fill="${or}"${S}/><path d="M-20,2 Q0,12 20,2" fill="none" stroke="${d}" stroke-width="6"${R}/><circle cx="-8" cy="-5" r="4" fill="#fff"/>`,
    basto: c => `<path d="M10,26 L10,-10 C10,-32 -18,-32 -18,-10" fill="none" stroke="${fosc}" stroke-width="12"${R}/><path d="M10,26 L10,-10 C10,-32 -18,-32 -18,-10" fill="none" stroke="#fff" stroke-width="9"${R}/><path d="M10,26 L10,-10 C10,-32 -18,-32 -18,-10" fill="none" stroke="${c}" stroke-width="9" stroke-dasharray="7 8"/>`,
    regal: (c, d) => `<rect x="-22" y="-14" width="44" height="36" rx="3" fill="${c}"${S}/><rect x="-25" y="-20" width="50" height="11" rx="2" fill="${c}"${S}/><rect x="-4" y="-20" width="8" height="42" fill="${d}"${S}/><path d="M0,-20 Q-20,-36 -16,-20Z" fill="${d}"${J}/><path d="M0,-20 Q20,-36 16,-20Z" fill="${d}"${J}/>`,
    guant: c => `<path d="M-14,18 L-14,-8 Q-14,-28 2,-26 Q15,-25 14,-6 Q26,-14 27,-2 Q24,10 14,12 L14,18Z" fill="${c}"${J}/><rect x="-17" y="16" width="34" height="11" rx="4" fill="#fff"${S}/>`,
    campana: () => `<path d="M-22,16 Q-14,10 -14,-6 Q-12,-24 0,-24 Q12,-24 14,-6 Q14,10 22,16Z" fill="${or}"${J}/><circle cx="0" cy="21" r="6" fill="${or}"${S}/><path d="M0,-23 L-14,-31 L-14,-18Z" fill="${vermell}"${J}/><path d="M0,-23 L14,-31 L14,-18Z" fill="${vermell}"${J}/>`,
    estrella: () => `<path d="M0,-27 L7.1,-9.7 L25.7,-8.3 L11.4,3.7 L15.9,21.8 L0,12 L-15.9,21.8 L-11.4,3.7 L-25.7,-8.3 L-7.1,-9.7Z" fill="${or}"${J}/>`,
    arbre: c => `<rect x="-5" y="18" width="10" height="12" fill="${marro}"${S}/><path d="M0,-32 L17,-8 L9,-8 L23,9 L14,9 L27,22 L-27,22 L-14,9 L-23,9 L-9,-8 L-17,-8Z" fill="${verd}"${J}/><circle cx="-6" cy="0" r="3.5" fill="${c}"${S}/><circle cx="8" cy="12" r="3.5" fill="${or}"${S}/><circle cx="-12" cy="15" r="3.5" fill="${blau}"${S}/>`,
    mitjo: c => `<path d="M-12,-24 L10,-24 L10,6 Q12,26 -8,28 Q-28,28 -22,14 L-12,8Z" fill="${c}"${J}/><rect x="-15" y="-29" width="28" height="10" rx="4" fill="#fff"${S}/>`,
    galeta: () => `<circle r="20" fill="#d99a52"${S}/><circle cx="-8" cy="-6" r="3.6" fill="#5a3418"/><circle cx="6" cy="-9" r="3.6" fill="#5a3418"/><circle cx="9" cy="7" r="3.6" fill="#5a3418"/><circle cx="-6" cy="9" r="3.6" fill="#5a3418"/><circle r="3.6" fill="#5a3418"/>`,
    barret: () => `<path d="M-22,14 Q-10,-34 22,-14 L20,14Z" fill="${vermell}"${J}/><rect x="-25" y="11" width="50" height="12" rx="6" fill="#fff"${S}/><circle cx="24" cy="-12" r="7" fill="#fff"${S}/>`,
  };

  window.PROVA = {
    id: 3,
    amplada: 1000, alcada: 1300, fons: '#dcecf5',
    llavor: 20251218, quantitat: 430,
    paleta: [vermell, verd, blau, taronja, '#ef8fb0', '#8e5bb5'],
    personatges: [
      {id: 'noel', nom: 'Pare Noel', x: 815, y: 250, gir: -7},
      {id: 'mare', nom: 'Mare Noel', x: 190, y: 905, gir: 6},
      {id: 'ren', nom: 'Ren', x: 130, y: 170, gir: 9},
      {id: 'neu', nom: 'Ninot de neu', x: 585, y: 1165, gir: -5},
      {id: 'follet', nom: 'Follet', x: 430, y: 455, gir: 11},
      {id: 'gingebre', nom: 'Home de gingebre', x: 870, y: 745, gir: -13},
      {id: 'tio', nom: 'Tió de Nadal', x: 330, y: 1180, gir: 0},
      {id: 'trencanous', nom: 'Trenca\u00adnous', x: 545, y: 790, gir: 8},
    ],
    // Objectes petits que tapen una mica cada personatge (no es poden tocar).
    tapes: [
      ['bola', 769, 288, 10, '#8e5bb5'], ['campana', 863, 290, 11],
      ['guarniment', 144, 943, -16, taronja, verd], ['mitjo', 238, 945, -35, '#ef8fb0'],
      ['grevol', 84, 208, -23], ['arbre', 178, 210, -34, verd],
      ['guarniment', 539, 1203, 2, blau, '#ef8fb0'], ['mitjo', 633, 1205, 9, '#ef8fb0'],
      ['campana', 384, 493, -20], ['barret', 478, 495, -25],
      ['espelma', 824, 783, -23, '#ef8fb0'], ['regal', 918, 785, -29, verd, '#8e5bb5'],
      ['galeta', 284, 1218, 12], ['campana', 378, 1220, 19],
      ['galeta', 499, 828, -22], ['galeta', 593, 830, -1],
    ],
    dibuixos: personatges,
    objectes,
  };
})();
