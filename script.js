// Vidéo d'accueil : elle s'arrête hors de l'écran et si le téléphone demande moins d'animations
const video = document.getElementById('pompes');
const calme = matchMedia('(prefers-reduced-motion: reduce)');
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !calme.matches) { video.muted = true; const p = video.play(); if (p) p.catch(() => {}); }
  else video.pause();
}).observe(video);

// Dans l'application Instagram ou Facebook, un PDF ne s'ouvre pas dans un nouvel onglet :
// sur Android on l'ouvre dans le navigateur du téléphone, sur iPhone on l'affiche dans la page
if (/Instagram|FBA[NV]/i.test(navigator.userAgent)) {
  document.querySelectorAll('a[data-pdf]').forEach((lien) => {
    const u = new URL(lien.getAttribute('href'), location.href);
    lien.removeAttribute('target');
    if (/Android/i.test(navigator.userAgent)) lien.href = 'intent://' + u.host + u.pathname + '#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=' + encodeURIComponent(u.href) + ';end';
  });
}

// Menu du téléphone : il se ferme après un choix ou un clic à côté
const menu = document.getElementById('menu');
document.addEventListener('click', (e) => { if (menu.open && (e.target.closest('.menu div a') || !menu.contains(e.target))) menu.open = false; });
