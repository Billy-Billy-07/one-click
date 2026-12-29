'use strict';
// Sans JavaScript, les deux langues restent visibles.
const R = document.documentElement;
function langue(l) { R.dataset.l = R.lang = l; try { localStorage.setItem('langue', l); } catch {} }
let gardee; try { gardee = localStorage.getItem('langue'); } catch {}
const voulue = new URLSearchParams(location.search).get('lang');
langue(['fr', 'en'].find(l => l === voulue) || gardee || (navigator.language.startsWith('fr') ? 'fr' : 'en'));
addEventListener('DOMContentLoaded', () => {
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  document.querySelector('#langue').onclick = () => langue(R.lang === 'fr' ? 'en' : 'fr');
  const go = document.querySelector('#go'); if (!go) return;
  const etat = (li, fr, en, ok) => { li.classList.toggle('ok', ok); li.querySelector('span[lang=fr]').textContent = fr; li.querySelector('span[lang=en]').textContent = en; };
  let t = [];
  go.onclick = () => {
    t.forEach(clearTimeout); go.classList.add('bas'); go.style.setProperty('--p', 0); t = [setTimeout(() => go.classList.remove('bas'), 160)];
    document.querySelectorAll('.demo li').forEach((li, i) => { etat(li, 'Prête', 'Ready', false); t.push(setTimeout(() => { etat(li, 'Envoyée', 'Sent', true); go.style.setProperty('--p', 25 * (i + 1)); }, 350 + i * 300)); });
  };
});
