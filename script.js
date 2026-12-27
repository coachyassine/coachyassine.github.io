const FR = [
  'images/hero/00.webp',
  'images/hero/01.webp',
  'images/hero/02.webp',
  'images/hero/03.webp',
  'images/hero/04.webp',
  'images/hero/05.webp',
  'images/hero/06.webp',
  'images/hero/07.webp',
  'images/hero/08.webp',
  'images/hero/09.webp',
  'images/hero/10.webp',
  'images/hero/11.webp',
  'images/hero/12.webp',
  'images/hero/13.webp',
  'images/hero/14.webp',
  'images/hero/15.webp',
  'images/hero/16.webp',
  'images/hero/17.webp',
  'images/hero/18.webp',
  'images/hero/19.webp',
  'images/hero/20.webp',
  'images/hero/21.webp',
  'images/hero/22.webp',
  'images/hero/23.webp'
];
const GOALS = [
  { id: 'gras', label: 'Perdre du gras', say: 'perdre du gras' },
  { id: 'muscle', label: 'Prendre du muscle', say: 'prendre du muscle' },
  { id: 'deux', label: 'Les deux à la fois', say: 'perdre du gras et prendre du muscle' }
];
const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const PLAN = {
  gras: [['Haut du corps', 60], ['Marche rapide', 45], ['Bas du corps', 60], ['Repos', 0], ['Corps entier', 60], ['Cardio doux', 40], ['Repos', 0]],
  muscle: [['Poussée', 70], ['Tirage', 70], ['Repos', 0], ['Jambes', 70], ['Haut du corps', 60], ['Bas du corps', 60], ['Repos', 0]],
  deux: [['Haut du corps, lourd', 60], ['Bas du corps, lourd', 60], ['Marche rapide', 40], ['Repos', 0], ['Haut du corps, volume', 60], ['Bas du corps, volume', 60], ['Repos', 0]]
};
const PROGS = [
  {"id": "p3", "titre": "3 jours par semaine", "file": "Programme 3 jours.pdf", "pdf": "programmes/programme-3-jours.pdf", "reel": "https://www.instagram.com/reel/Da3ZTbpAJMG/", "note": "Repos mardi, jeudi, samedi et dimanche. Choisis tes exercices pour chaque muscle et garde les mêmes plusieurs semaines.", "jours": [{"nom": "Lundi, pousser", "lignes": [{"a": "Pecs", "b": "2 exercices"}, {"a": "Épaules", "b": "2 exercices"}, {"a": "Triceps", "b": "2 exercices"}, {"a": "Abdos", "b": "2 exercices"}, {"a": "Marche inclinée", "b": "30 min"}]}, {"nom": "Mercredi, tirer", "lignes": [{"a": "Dos", "b": "3 exercices"}, {"a": "Trapèzes", "b": "1 exercice"}, {"a": "Biceps", "b": "2 exercices"}, {"a": "Marche inclinée", "b": "30 min"}]}, {"nom": "Vendredi, jambes", "lignes": [{"a": "Quadriceps", "b": "3 exercices"}, {"a": "Ischios", "b": "2 exercices"}, {"a": "Fessiers", "b": "1 exercice"}, {"a": "Mollets", "b": "1 exercice"}, {"a": "Abdos", "b": "2 exercices"}, {"a": "Marche inclinée", "b": "30 min"}]}]},
  {"id": "p4", "titre": "4 jours, haut et bas du corps", "file": "Programme 4 jours.pdf", "pdf": "programmes/programme-4-jours.pdf", "reel": "https://www.instagram.com/reel/DeXp2a1Imi-/", "note": "Repos mercredi, samedi et dimanche. Note ta charge à chaque séance.", "jours": [{"nom": "Lundi, haut du corps", "lignes": [{"a": "Développé couché incliné", "b": "3 x 10"}, {"a": "Tirage vertical", "b": "3 x 12"}, {"a": "Développé épaules aux haltères", "b": "3 x 10"}, {"a": "Tirage horizontal", "b": "3 x 12"}, {"a": "Élévations latérales", "b": "3 x 15"}, {"a": "Triceps", "b": "3 x 12"}]}, {"nom": "Mardi, bas du corps", "lignes": [{"a": "Squat", "b": "3 x 10"}, {"a": "Presse à cuisses", "b": "3 x 12"}, {"a": "Leg curl", "b": "3 x 12"}, {"a": "Mollets", "b": "3 x 15"}, {"a": "Abdos", "b": "3 x 20"}]}, {"nom": "Jeudi, haut du corps 2", "lignes": [{"a": "Développé couché", "b": "3 x 10"}, {"a": "Rowing haltère", "b": "3 x 12"}, {"a": "Écarté à la machine", "b": "3 x 15"}, {"a": "Tirage vertical, autre prise", "b": "3 x 12"}, {"a": "Élévations latérales", "b": "3 x 15"}, {"a": "Curl biceps", "b": "3 x 12"}]}, {"nom": "Vendredi, bas du corps 2", "lignes": [{"a": "Soulevé de terre roumain", "b": "3 x 10"}, {"a": "Fentes marchées", "b": "3 x 10"}, {"a": "Leg extension", "b": "3 x 15"}, {"a": "Mollets", "b": "3 x 15"}, {"a": "Planche", "b": "3 x 60 s"}]}]},
  {"id": "p5", "titre": "5 jours par semaine", "file": "Programme 5 jours.pdf", "pdf": "programmes/programme-5-jours.pdf", "reel": "https://www.instagram.com/reel/DfFvYpkIo3k/", "note": "Repos jeudi et dimanche. Polyarticulaire : squat ou presse à cuisses. Isolation : leg extension ou leg curl.", "jours": [{"nom": "Lundi, pousser", "lignes": [{"a": "Pecs", "b": "2 exercices"}, {"a": "Épaules", "b": "2 exercices"}, {"a": "Triceps", "b": "2 exercices"}]}, {"nom": "Mardi, tirer", "lignes": [{"a": "Dos", "b": "3 exercices"}, {"a": "Biceps", "b": "2 exercices"}, {"a": "Arrière des épaules", "b": "1 exercice"}]}, {"nom": "Mercredi, jambes", "lignes": [{"a": "Polyarticulaire", "b": "2 exercices"}, {"a": "Isolation", "b": "2 exercices"}, {"a": "Mollets", "b": "2 exercices"}]}, {"nom": "Vendredi, haut du corps", "lignes": [{"a": "Pecs", "b": "2 exercices"}, {"a": "Dos", "b": "2 exercices"}, {"a": "Épaules", "b": "2 exercices"}]}, {"nom": "Samedi, jambes et bras", "lignes": [{"a": "Polyarticulaire", "b": "1 exercice"}, {"a": "Isolation", "b": "2 exercices"}, {"a": "Biceps", "b": "2 exercices"}, {"a": "Triceps", "b": "1 exercice"}]}]},
  {"id": "p6", "titre": "6 jours, Arnold split", "file": "Programme 6 jours.pdf", "pdf": "programmes/programme-6-jours.pdf", "reel": "https://www.instagram.com/reel/Db_gMrYgNiE/", "note": "Un jour de repos entre le jour 3 et le jour 4. Après la sixième séance, prends un jour de repos puis recommence le cycle.", "jours": [{"nom": "Jour 1, pousser", "lignes": [{"a": "Pecs", "b": "3 exercices"}, {"a": "Épaules", "b": "2 exercices"}, {"a": "Triceps", "b": "2 exercices"}, {"a": "Abdos", "b": "2 exercices"}]}, {"nom": "Jour 2, tirer", "lignes": [{"a": "Dos", "b": "3 exercices"}, {"a": "Arrière des épaules", "b": "1 exercice"}, {"a": "Trapèzes", "b": "1 exercice"}, {"a": "Biceps", "b": "2 exercices"}]}, {"nom": "Jour 3, jambes", "lignes": [{"a": "Quadriceps", "b": "3 exercices"}, {"a": "Ischios", "b": "2 exercices"}, {"a": "Fessiers", "b": "1 exercice"}, {"a": "Mollets", "b": "2 exercices"}]}, {"nom": "Jour 4, pecs et dos", "lignes": [{"a": "Pecs", "b": "3 exercices"}, {"a": "Dos", "b": "3 exercices"}]}, {"nom": "Jour 5, épaules et bras", "lignes": [{"a": "Épaules", "b": "3 exercices"}, {"a": "Biceps", "b": "3 exercices"}, {"a": "Triceps", "b": "3 exercices"}, {"a": "Abdos", "b": "1 exercice"}]}, {"nom": "Jour 6, jambes", "lignes": [{"a": "Ischios", "b": "3 exercices"}, {"a": "Quadriceps", "b": "2 exercices"}, {"a": "Fessiers", "b": "1 exercice"}, {"a": "Mollets", "b": "2 exercices"}]}]},
  {"id": "db", "titre": "Séance dos et biceps", "file": "Seance dos et biceps.pdf", "pdf": "programmes/seance-dos-biceps.pdf", "reel": "https://www.instagram.com/reel/Dd7QCLRAKV2/", "note": "La fourchette va de la première à la dernière série.", "jours": [{"nom": "Dos", "lignes": [{"a": "Tirage vertical", "b": "3 séries, 12 à 10"}, {"a": "Tirage vertical à un bras", "b": "2 séries, 12 à 10"}, {"a": "Tirage horizontal à la poulie", "b": "3 séries, 12 à 10"}, {"a": "Rowing T bar", "b": "2 séries, 10 à 8"}, {"a": "Pull over bras tendus", "b": "2 séries, 15"}, {"a": "Extension du dos", "b": "3 séries, 20 à 15"}]}, {"nom": "Biceps", "lignes": [{"a": "Curl au pupitre", "b": "3 séries, 12 à 10"}, {"a": "Curl incliné aux haltères", "b": "3 séries, 12 à 10"}]}]},
  {"id": "tr", "titre": "Séance triceps", "file": "Seance triceps.pdf", "pdf": "programmes/seance-triceps.pdf", "reel": "https://www.instagram.com/reel/DbG3-s0IUOx/", "note": "Contrôle la descente et garde une bonne exécution.", "jours": [{"nom": "Triceps", "lignes": [{"a": "Extension à la poulie, au dessus de la tête", "b": "3 séries, 8 à 12, contrôlées"}, {"a": "Développé couché prise serrée", "b": "3 séries, 6 à 10, lourd"}, {"a": "Extension à la poulie", "b": "3 séries, 10 à 15"}, {"a": "Barre au front", "b": "2 séries, 10 à 12"}]}]}
];
// Verre liquide : dans Chrome et Edge sur ordinateur, les bords du verre courbent l'image derrière
function verre(racine) {
  let svg = document.getElementById('verres');
  if (svg) svg.remove();
  const large = window.innerWidth > 1160 && navigator.userAgentData;
  let defs = '';
  racine.querySelectorAll('.cd, .dm, .hc .lo').forEach((el, i) => {
    el.style.backdropFilter = '';
    if (!large) return;
    const w = el.offsetWidth, h = el.offsetHeight, r = Math.min(parseFloat(getComputedStyle(el).borderRadius) || 0, h / 2), bord = Math.min(26, h / 2.4);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'), d = x.createImageData(w, h);
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
      const px = u + 0.5 - w / 2, py = v + 0.5 - h / 2, qx = Math.abs(px) - w / 2 + r, qy = Math.abs(py) - h / 2 + r;
      const coin = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)), dans = r - coin - Math.min(Math.max(qx, qy), 0);
      const f = Math.pow(Math.max(0, 1 - Math.max(dans, 0) / bord), 2);
      const nx = coin > 0 ? Math.max(qx, 0) / coin : qx > qy ? 1 : 0, ny = coin > 0 ? Math.max(qy, 0) / coin : qx > qy ? 0 : 1;
      const k = 4 * (v * w + u);
      d.data[k] = 128 - 127 * f * nx * Math.sign(px); d.data[k + 1] = 128 - 127 * f * ny * Math.sign(py); d.data[k + 2] = 128; d.data[k + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    defs += '<filter id="verre' + i + '" x="0" y="0" width="' + w + '" height="' + h + '" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="' + c.toDataURL() + '" x="0" y="0" width="' + w + '" height="' + h + '" result="carte"/><feDisplacementMap in="SourceGraphic" in2="carte" scale="' + Math.round(bord * 3) + '" xChannelSelector="R" yChannelSelector="G"/></filter>';
    el.style.backdropFilter = 'blur(2px) url(#verre' + i + ') saturate(1.5)';
  });
  if (!defs) return;
  const boite = document.createElement('div');
  boite.innerHTML = '<svg id="verres" width="0" height="0" aria-hidden="true" style="position:absolute">' + defs + '</svg>';
  document.body.appendChild(boite.firstChild);
}

// Yassine suit la souris dans l'accueil, le titre glisse à l'opposé pour la profondeur
function suivre(racine) {
  const zone = racine.querySelector('.hr'), perso = racine.querySelector('.db img'), titre = racine.querySelector('.hr h1');
  if (!zone || !perso || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const calme = window.matchMedia('(prefers-reduced-motion: reduce)');
  let x = 0, y = 0, cx = 0, cy = 0, boucle = 0, avant = 0;
  perso.style.transformOrigin = '59% 100%'; perso.style.willChange = 'transform';
  const pas = (t) => {
    const k = 1 - Math.exp(-Math.min(50, t - avant || 16) / 130); avant = t;
    cx += (x - cx) * k; cy += (y - cy) * k;
    const fini = Math.abs(x - cx) + Math.abs(y - cy) < 0.002;
    if (fini) { cx = x; cy = y; }
    perso.style.transform = 'perspective(1300px) translate3d(' + (cx * 38).toFixed(2) + 'px,' + (cy * 14).toFixed(2) + 'px,0) rotateY(' + (cx * 9).toFixed(3) + 'deg) rotateX(' + (cy * -2.5).toFixed(3) + 'deg)';
    if (titre) titre.style.transform = 'translate3d(' + (cx * -14).toFixed(2) + 'px,' + (cy * -6).toFixed(2) + 'px,0)';
    boucle = fini ? 0 : requestAnimationFrame(pas);
  };
  const aller = (a, b) => { x = calme.matches ? 0 : a; y = calme.matches ? 0 : b; if (!boucle) { avant = 0; boucle = requestAnimationFrame(pas); } };
  const bouge = (e) => { if (e.pointerType === 'touch') return; const r = zone.getBoundingClientRect(); aller((e.clientX - r.left) / r.width * 2 - 1, Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1))); };
  const sort = () => aller(0, 0);
  zone.addEventListener('pointermove', bouge, { passive: true }); zone.addEventListener('pointerleave', sort);
  return () => { zone.removeEventListener('pointermove', bouge); zone.removeEventListener('pointerleave', sort); cancelAnimationFrame(boucle); };
}


const $ = (id) => document.getElementById(id);
const calme = window.matchMedia('(prefers-reduced-motion: reduce)');
// L'animation se charge après la page, en version légère sur téléphone
const petit = window.matchMedia('(max-width: 760px)').matches;
const vues = petit ? FR.map((u) => u.replace('hero/', 'hero-m/')) : FR;
const images = [];
function charger() {
  const eco = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
  if (eco || calme.matches) return Promise.resolve(false);
  return Promise.all(vues.map((u, k) => { const i = new Image(); i.src = u; return i.decode().then(() => { images[k] = i; }, () => {}); })).then(() => true);
}

// Titre qui se colore, téléphones qui montent et cercle qui se remplit au défilement
function peindre() {
  const vh = window.innerHeight, tel = $('telephones'), mots = $('mots');
  const q = calme.matches ? 1 : Math.max(0, Math.min(1, (vh - tel.getBoundingClientRect().top) / Math.min(620, vh * 0.8)));
  const k = 1 - Math.pow(1 - q, 3);
  [...tel.children].forEach((el, n) => { el.style.translate = '0 ' + ((1 - k) * (n ? 150 : 80)).toFixed(1) + 'px'; });
  $('anneau').setAttribute('stroke-dasharray', (75 * k).toFixed(1) + ' 100');
  const p = calme.matches ? 1 : (vh * 0.92 - mots.getBoundingClientRect().top) / (vh * 0.5), s = mots.children;
  for (let i = 0; i < s.length; i++) s[i].style.color = p * s.length > i + 0.4 ? '' : '#A9B0C0';
}

// Étapes de la méthode : la ligne se trace, puis les textes arrivent l'un après l'autre
function reveler() {
  const vh = window.innerHeight, off = calme.matches;
  let attente = 0;
  for (const row of $('etapes').children) {
    const top = row.getBoundingClientRect().top, on = off || top < vh * 0.86;
    if (!on && top < vh) continue;
    if (String(on) === row.dataset.on) continue;
    row.dataset.on = String(on);
    const line = row.children[0], parts = [row.children[1], row.children[2].children[0], row.children[2].children[1]], d = attente;
    if (on && !off) attente += 160;
    line.style.transition = on && !off ? 'transform 900ms cubic-bezier(.2,.7,.2,1) ' + d + 'ms' : 'none';
    line.style.transform = on ? 'none' : 'scaleX(0)';
    parts.forEach((el, i) => {
      const t = 'cubic-bezier(.2,.7,.2,1) ' + (d + 120 + i * 130) + 'ms';
      el.style.transition = on && !off ? 'opacity 700ms ' + t + ', transform 800ms ' + t + ', filter 700ms ' + t : 'none';
      el.style.opacity = on ? '1' : '0';
      el.style.transform = on ? 'none' : i === 0 ? 'translateX(-24px)' : 'translateY(30px)';
      el.style.filter = on ? 'none' : 'blur(6px)';
    });
  }
}

// Yassine contracte, tient, relâche, et le compteur avance d'une répétition
let boucle = 0, pose = -1, reps = 1;
function poser(e) {
  const k = Math.round(e * (FR.length - 1)), i = images[k];
  if (k === pose || !i) return;
  if (pose < 0 && $('heros-m')) $('heros-m').remove();
  pose = k; $('heros').src = vues[k];
}
function demarrer() {
  cancelAnimationFrame(boucle);
  document.querySelectorAll('video').forEach((v) => { if (calme.matches) v.pause(); });
  if (calme.matches || !images.length) return;
  const UP = 750, HOLD = 1900, DOWN = 1000, REST = 350, T = UP + HOLD + DOWN + REST, F = 15 / 23;
  const ease = (x) => 1 - Math.pow(1 - x, 2), io = (x) => x * x * (3 - 2 * x);
  let t0 = null, n = 0;
  const pas = (now) => {
    boucle = requestAnimationFrame(pas);
    if (t0 === null) t0 = now + 500;
    const el = now - t0;
    if (el < 0 || window.scrollY > 1000) return;
    const c = Math.floor(el / T), x = el - c * T;
    poser(x < UP ? F * ease(x / UP) : x < UP + HOLD ? F + (1 - F) * (x - UP) / HOLD : x < UP + HOLD + DOWN ? 1 - io((x - UP - HOLD) / DOWN) : 0);
    if (c !== n) { n = c; reps++; $('reps').textContent = String(((reps - 1) % 12) + 1).padStart(2, '0'); }
  };
  boucle = requestAnimationFrame(pas);
}

// Objectif, semaine type et message prêt à coller
let but = 'deux';
function message() {
  const nom = $('nom').value.trim(), g = GOALS.find((x) => x.id === but);
  return 'COACHING. Salut Yassine' + (nom ? ", moi c'est " + nom : '') + '. Je veux ' + g.say + " et je peux m'entraîner " + $('freq').value + ' fois par semaine.';
}
function rafraichir() {
  document.querySelectorAll('.choix').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.but === but)));
  $('semaine').replaceChildren(...PLAN[but].map(([quoi, min], i) => {
    const d = document.createElement('div'), t = [['b', DAYS[i]], ['span', quoi], ['small', min ? min + ' min' : 'Tu récupères']];
    d.className = 'jour' + (!min ? ' repos' : min < 50 ? ' doux' : '');
    t.forEach(([tag, txt]) => { const e = document.createElement(tag); e.textContent = txt; d.append(e); });
    return d;
  }));
  $('nb').textContent = $('freq').value;
  $('message').textContent = message();
  $('envoyer').textContent = 'Copier et ouvrir le DM Instagram';
}
document.querySelectorAll('.choix').forEach((b) => b.addEventListener('click', () => { but = b.dataset.but; rafraichir(); }));
$('nom').addEventListener('input', rafraichir);
$('freq').addEventListener('input', rafraichir);
function copier(texte) {
  const secours = () => {
    const t = document.createElement('textarea');
    t.value = texte; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:0;top:0;opacity:0;font-size:16px';
    document.body.append(t); t.select(); t.setSelectionRange(0, texte.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove(); return ok;
  };
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texte).then(() => true, secours);
  return Promise.resolve(secours());
}
$('envoyer').addEventListener('click', () => {
  copier(message()).then((ok) => { $('envoyer').textContent = ok ? 'Message copié, colle-le dans le DM' : 'Copie le message ci-dessus, puis colle-le'; });
});

// Dans l'application Instagram ou Facebook, un PDF ne se télécharge pas directement :
// sur Android on l'ouvre dans le navigateur du téléphone, sur iPhone on l'affiche dans la page
const appli = /Instagram|FBA[NV]/i.test(navigator.userAgent), android = /Android/i.test(navigator.userAgent);
function pdf(lien, chemin, nom) {
  const adresse = new URL(chemin, location.href);
  lien.href = appli && android ? 'intent://' + adresse.host + adresse.pathname + '#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=' + encodeURIComponent(adresse.href) + ';end' : adresse.href;
  if (appli) lien.removeAttribute('download'); else lien.download = nom;
}
if (appli) document.querySelectorAll('a[download][href$=".pdf"]').forEach((l) => pdf(l, l.getAttribute('href'), ''));

// Fiche d'un programme gratuit
const fiche = $('fiche');
function ouvrir(id) {
  const p = PROGS.find((x) => x.id === id);
  $('f-titre').textContent = p.titre;
  $('f-note').textContent = p.note;
  pdf($('f-pdf'), p.pdf, p.file);
  $('f-video').href = p.reel;
  $('f-jours').replaceChildren(...p.jours.map((j) => {
    const s = document.createElement('div'), h = document.createElement('h3');
    h.textContent = j.nom; h.style.cssText = 'margin: 0 0 6px; font-size: 19px; font-weight: 600; color: #1B3BB8'; s.append(h);
    j.lignes.forEach((l) => {
      const d = document.createElement('div'), a = document.createElement('span'), b = document.createElement('strong');
      d.style.cssText = 'display: flex; justify-content: space-between; gap: 16px; padding: 9px 0; border-top: 1px solid #D5D9E3';
      a.textContent = l.a; b.textContent = l.b; b.style.cssText = 'font-weight: 600; text-align: right'; d.append(a, b); s.append(d);
    });
    return s;
  }));
  fiche.showModal(); fiche.scrollTop = 0;
}
document.querySelectorAll('[data-programme]').forEach((b) => b.addEventListener('click', () => ouvrir(b.dataset.programme)));
$('fermer').addEventListener('click', () => fiche.close());
fiche.addEventListener('click', (e) => { if (e.target === fiche) fiche.close(); });

// Menu du téléphone : il se ferme après un choix ou un clic à côté
document.addEventListener('click', (e) => { const m = $('menu'); if (m.open && (e.target.closest('.mp a') || !m.contains(e.target))) m.open = false; });

// Une vidéo se télécharge et tourne seulement quand elle arrive à l'écran
const oeil = new IntersectionObserver((liste) => liste.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) { v.pause(); return; }
  if (calme.matches) return;
  if (!v.src) v.src = v.dataset.src;
  v.muted = true; const p = v.play(); if (p) p.catch(() => {});
}), { rootMargin: '200px 0px' });
document.querySelectorAll('video').forEach((v) => oeil.observe(v));

let attente = false;
window.addEventListener('scroll', () => { if (attente) return; attente = true; requestAnimationFrame(() => { attente = false; peindre(); reveler(); }); }, { passive: true });
window.addEventListener('resize', () => { peindre(); reveler(); });
calme.addEventListener('change', () => { demarrer(); peindre(); reveler(); });
rafraichir(); peindre();
let minuteur; const poserVerre = () => { clearTimeout(minuteur); minuteur = setTimeout(() => verre(document), 200); };
window.addEventListener('resize', poserVerre); poserVerre();
suivre(document);
const lancer = () => setTimeout(() => charger().then((ok) => { if (ok) demarrer(); }), 300);
if (document.readyState === 'complete') lancer(); else window.addEventListener('load', lancer);
