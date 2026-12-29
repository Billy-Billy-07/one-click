'use strict';
// Seule destination possible : One Click, sur ce PC. Rien n'est garde, rien n'est envoye ailleurs.
{
  const recu = new URLSearchParams(location.search), envoi = new URLSearchParams();
  for (const k of ['code', 'state', 'error', 'error_reason', 'error_description']) if (recu.get(k)) envoi.set(k, recu.get(k));
  const bon = /^[\w-]{20,100}$/.test(envoi.get('state') || '') && (envoi.has('code') || envoi.has('error')) && String(envoi).length < 6000;
  const adresse = 'http://127.0.0.1:47654/?' + envoi;
  history.replaceState(null, '', location.pathname);       // le code ne reste pas dans l'historique de cette page
  if (bon) location.replace(adresse);
  addEventListener('DOMContentLoaded', () => {
    document.querySelector('#attente').hidden = !bon; document.querySelector('#vide').hidden = bon;
    if (bon) document.querySelector('#suite').href = adresse;
  });
}
