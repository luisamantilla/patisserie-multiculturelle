/* Fonctions partagées : note étoilée, carte Leaflet et cartes de boulangerie. */

(function () {
  var D = window.SITE_DATA;

  function etoiles(note) {
    if (!note) {
      return '<span class="rating is-missing"><span class="stars" aria-hidden="true">★★★★★</span>' +
        '<span class="rating-value placeholder-inline">note à relever</span></span>';
    }
    var pct = (note.valeur / 5) * 100;
    var libelle = note.valeur.toFixed(1).replace(".", ",") + " sur 5 d'après " + note.avis + " avis Google, relevés " + note.releve;
    return '<span class="rating" title="' + libelle + '">' +
      '<span class="stars" aria-hidden="true">★★★★★<span style="width:' + pct.toFixed(1) + '%">★★★★★</span></span>' +
      '<span class="rating-value">' + note.valeur.toFixed(1).replace(".", ",") + "/5 · " + note.avis + ' avis</span>' +
      '<span class="visually-hidden">' + libelle + "</span></span>";
  }

  function carteBoulangerie(b) {
    var media = b.photo
      ? '<div class="card-media"><img src="' + b.photo + '" alt="' + b.nom + '" loading="lazy" /></div>'
      : '<div class="card-media"><div class="placeholder">photo de la boulangerie</div></div>';
    var resume = b.resume
      ? "<p>" + b.resume + "</p>"
      : '<p><span class="placeholder-inline">présentation à écrire après le terrain</span></p>';
    return '<a class="bakery-card" href="' + b.page + '">' + media +
      '<div class="card-body"><h3>' + b.nom + "</h3>" + etoiles(b.note) + resume +
      '<span class="card-go">Lire la visite →</span></div></a>';
  }

  function initCartes(villeId) {
    var cible = document.querySelector("#bakery-choice");
    if (!cible || !D) return;
    var ville = D.villes.filter(function (v) { return v.id === villeId; })[0];
    if (!ville) return;
    cible.innerHTML = ville.boulangeries.map(carteBoulangerie).join("");
  }

  function initMap(villeId) {
    var hote = document.querySelector("#map");
    if (!hote || !D || typeof L === "undefined") return;
    var ville = D.villes.filter(function (v) { return v.id === villeId; })[0];
    if (!ville) return;

    var avecCoords = ville.boulangeries.filter(function (b) { return b.coords; });
    var map = L.map("map", { scrollWheelZoom: false }).setView(ville.centre, ville.zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; les contributeurs <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    avecCoords.forEach(function (b) {
      var contenu = "<strong>" + b.nom + "</strong>" +
        (b.adresse ? b.adresse + "<br />" : "") +
        '<a href="' + b.page + '">Lire la visite</a>';
      L.marker(b.coords).addTo(map).bindPopup(contenu);
    });

    if (avecCoords.length > 1) {
      map.fitBounds(avecCoords.map(function (b) { return b.coords; }), { padding: [50, 50] });
    }

    var note = document.querySelector("#map-note");
    if (note) {
      if (!avecCoords.length) {
        note.innerHTML = '<span class="placeholder-inline">adresses à relever</span> Aucun point n\'est encore placé pour cette ville, la carte montre le centre-ville.';
      } else if (avecCoords.some(function (b) { return b.coordsApprox; })) {
        note.innerHTML = '<span class="placeholder-inline">à vérifier</span> Les points sont positionnés à partir des adresses relevées et restent approximatifs. Faire défiler la carte avec deux doigts, le zoom à la molette est désactivé.';
      } else {
        note.innerHTML = "Faire défiler la carte avec deux doigts, le zoom à la molette est désactivé.";
      }
    }
  }

  window.SITE = { etoiles: etoiles, initCartes: initCartes, initMap: initMap };
})();
