// Charge le contenu de infos.html dans l'élément <div id="infos"> de la page.
// Ne pas modifier : les infos se changent dans infos.html.
fetch('infos.html')
  .then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.text();
  })
  .then(function (html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    document.getElementById('infos').innerHTML = doc.body.innerHTML;
  })
  .catch(function () {
    document.getElementById('infos').innerHTML =
      '<p class="a-remplir">Les informations pratiques n\'ont pas pu se charger. Rechargez la page.</p>';
  });
