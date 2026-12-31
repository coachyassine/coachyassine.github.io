// Vidéo d'accueil : elle s'arrête hors de l'écran et si le téléphone demande moins d'animations
const video = document.getElementById('pompes');
const calme = matchMedia('(prefers-reduced-motion: reduce)');
new IntersectionObserver(([e]) => {
  if (e.isIntersecting && !calme.matches) { video.muted = true; const p = video.play(); if (p) p.catch(() => {}); }
  else video.pause();
}).observe(video);

// Dans Instagram, Facebook ou TikTok, un téléchargement direct ou un nouvel onglet peut rester sans effet :
// on ouvre le PDF dans la page, et sur Android (Instagram, Facebook) dans le navigateur du téléphone
const ua = navigator.userAgent;
if (/Instagram|FBA[NV]|TikTok|musical_ly|Bytedance/i.test(ua)) {
  document.querySelectorAll('a[data-pdf]').forEach((lien) => {
    const u = new URL(lien.getAttribute('href'), location.href);
    lien.removeAttribute('target'); lien.removeAttribute('download');
    if (/Android/i.test(ua) && /Instagram|FBA[NV]/i.test(ua)) lien.href = 'intent://' + u.host + u.pathname + '#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=' + encodeURIComponent(u.href) + ';end';
  });
}

// Menu du téléphone : il se ferme après un choix ou un clic à côté
const menu = document.getElementById('menu');
document.addEventListener('click', (e) => { if (menu.open && (e.target.closest('.menu div a') || !menu.contains(e.target))) menu.open = false; });
