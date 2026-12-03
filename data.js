/* Source unique des données du site : villes, boulangeries et produits.
   La carte, les pages de ville et le quiz lisent toutes ce fichier.
   note: null signifie que la note Google n'a pas encore été relevée.
   coordsApprox: true signifie que le point doit être vérifié avant publication. */

window.SITE_DATA = {
  villes: [
    {
      id: "miami",
      nom: "Miami",
      page: "miami.html",
      centre: [25.793, -80.19],
      zoom: 12,
      boulangeries: [
        {
          id: "flagler",
          nom: "Flagler St. Bakery",
          page: "miami-flagler.html",
          adresse: "Downtown Miami",
          coords: [25.7745, -80.1952],
          coordsApprox: true,
          note: { valeur: 4.7, avis: 85, releve: "début décembre 2026" },
          resume: "Une boulangerie où les traditions française, cubaine et asiatique se rencontrent et se transforment mutuellement.",
          photo: "assets/flagler/storefront.jpg",
          produits: [
            {
              id: "pandan",
              nom: "Pandan coconut bow tie",
              photo: "assets/flagler/pandan-coconut-bow-tie.jpg",
              profil: { texture: "feuillete", moment: "matin", gout: "aventureux", origine: "asie", format: "viennoiserie" }
            },
            {
              id: "mochi",
              nom: "Pumpkin butter mochi",
              photo: "assets/flagler/pumpkin-butter-mochi.jpg",
              profil: { texture: "moelleux", moment: "apresmidi", gout: "aventureux", origine: "asie", format: "gateau" }
            },
            {
              id: "medianoche",
              nom: "Medianoche croissant",
              photo: "assets/flagler/medianoche-croissant.webp",
              profil: { texture: "feuillete", moment: "midi", gout: "aventureux", origine: "latine", format: "sale" }
            }
          ]
        },
        {
          id: "caracas",
          nom: "Caracas Bakery",
          page: "miami-caracas.html",
          adresse: "Biscayne Boulevard, Miami",
          coords: [25.812, -80.186],
          coordsApprox: true,
          note: { valeur: 4.2, avis: 667, releve: "début décembre 2026" },
          resume: "Une boulangerie familiale où la mémoire vénézuélienne rencontre la technique française et la culture contemporaine de Miami.",
          photo: "assets/caracas/interior-hero.jpg",
          produits: [
            {
              id: "palmerita",
              nom: "Palmerita / Kouign-amann",
              photo: "assets/caracas/palmerita.jpg",
              profil: { texture: "feuillete", moment: "matin", gout: "classique", origine: "latine", format: "viennoiserie" }
            },
            {
              id: "pandulce",
              nom: "Pan dulce",
              photo: "assets/caracas/pan-dulce.jpg",
              profil: { texture: "moelleux", moment: "matin", gout: "classique", origine: "latine", format: "pain" }
            },
            {
              id: "goyave-danish",
              nom: "Danish à la goyave et au fromage",
              photo: "assets/caracas/guava-cheese-danish.jpg",
              profil: { texture: "feuillete", moment: "apresmidi", gout: "aventureux", origine: "latine", format: "viennoiserie" }
            }
          ]
        }
      ]
    },
    {
      id: "naples",
      nom: "Naples",
      page: "naples.html",
      centre: [26.157, -81.78],
      zoom: 12,
      boulangeries: [
        {
          id: "labaguette",
          nom: "Bistro La Baguette",
          page: "naples-labaguette.html",
          adresse: "3560 Tamiami Trail East, Naples",
          coords: [26.1253, -81.7598],
          coordsApprox: true,
          note: { valeur: 4.4, avis: 423, releve: "fin novembre 2026" },
          resume: "Un bistro français dont le marché du samedi matin réunit des habitués autour des pâtisseries de Valérie.",
          photo: "images/labaguette-facade.jpg",
          produits: [
            {
              id: "kouign",
              nom: "Kouign-amann",
              prix: "$5.95",
              photo: "images/labaguette-patisseries-2.jpg",
              profil: { texture: "feuillete", moment: "matin", gout: "classique", origine: "france", format: "viennoiserie" }
            },
            {
              id: "quiche-poireaux",
              nom: "Quiche aux poireaux",
              prix: "$7.50",
              photo: "images/a-classer-9446.jpg",
              profil: { texture: "feuillete", moment: "midi", gout: "classique", origine: "france", format: "sale" }
            },
            {
              id: "quiche-epinards",
              nom: "Quiche aux épinards et à la feta",
              prix: "$7.50",
              photo: "images/labaguette-quiche-epinards-feta.jpg",
              profil: { texture: "feuillete", moment: "midi", gout: "classique", origine: "france", format: "sale" }
            },
            {
              id: "brioche-peche",
              nom: "Pudding de brioche à la pêche",
              photo: "images/a-classer-9442.jpg",
              profil: { texture: "moelleux", moment: "apresmidi", gout: "aventureux", origine: "americaine", format: "gateau" }
            }
          ]
        },
        {
          id: "normandie",
          nom: "Café Normandie",
          page: "naples-normandie.html",
          adresse: "3756 Tamiami Trail North, Naples",
          coords: [26.1869, -81.8012],
          coordsApprox: true,
          note: { valeur: 4.7, avis: 276, releve: "fin novembre 2026" },
          resume: "Un café tenu par Anthony et Sandie, où les habitués sont connus par leur prénom et où la Normandie croise l'Amérique latine.",
          photo: "images/normandie-marche.jpg",
          produits: [
            {
              id: "friand-goyave",
              nom: "Friand goyave et fromage frais",
              prix: "$4.50",
              photo: "images/normandie-goyave.jpg",
              profil: { texture: "feuillete", moment: "matin", gout: "aventureux", origine: "latine", format: "viennoiserie" }
            },
            {
              id: "chausson-mangue",
              nom: "Chausson mangue et chutney",
              prix: "$5.50",
              photo: "images/normandie-mangue.jpg",
              profil: { texture: "feuillete", moment: "midi", gout: "aventureux", origine: "latine", format: "sale" }
            },
            {
              id: "tarte-normande",
              nom: "Tarte normande pommes et cannelle",
              prix: "$4.50",
              photo: "images/normandie-tarte.jpg",
              profil: { texture: "moelleux", moment: "apresmidi", gout: "classique", origine: "france", format: "tarte" }
            }
          ]
        }
      ]
    },
    {
      id: "durham",
      nom: "Durham",
      page: "durham.html",
      centre: [35.996, -78.9],
      zoom: 12,
      boulangeries: [
        {
          id: "larecette",
          nom: "La Recette Pâtisserie",
          page: "durham-larecette.html",
          adresse: "4823 Meadow Drive, suite 115, Durham",
          coords: [35.8983, -78.8945],
          coordsApprox: false,
          note: { valeur: 4.9, avis: 330, releve: "début décembre 2026" },
          resume: "Une pâtisserie algérienne et française cachée derrière un centre commercial, où le zaatar et la fleur d'oranger passent par le feuilletage français.",
          photo: "images/larecette-vitrine.webp",
          produits: [
            {
              id: "labneh-zaatar",
              nom: "Danish labneh et zaatar",
              prix: "$5",
              photo: "images/larecette-labneh-zaatar.webp",
              profil: { texture: "feuillete", moment: "matin", gout: "aventureux", origine: "moyenorient", format: "sale" }
            },
            {
              id: "chausson-cerise-goyave",
              nom: "Chausson cerise et goyave",
              photo: "images/larecette-cerise-goyave.jpg",
              profil: { texture: "feuillete", moment: "apresmidi", gout: "aventureux", origine: "latine", format: "viennoiserie" }
            },
            {
              id: "gateau-automne",
              nom: "Gâteau d’automne",
              photo: "images/larecette-gateau-automne.jpg",
              profil: { texture: "moelleux", moment: "apresmidi", gout: "aventureux", origine: "americaine", format: "gateau" }
            }
          ]
        },
        {
          id: "loaf",
          nom: "Loaf",
          page: "durham-loaf.html",
          adresse: "111 W Parrish St, Durham, NC 27701",
          coords: [35.9957, -78.9007],
          coordsApprox: false,
          note: { valeur: 4.8, avis: 369, releve: "début décembre 2026" },
          resume: "Une petite boulangerie du centre-ville, bâtie sur un four à bois, où la technique française est un savoir-faire ordinaire plutôt qu'une enseigne.",
          photo: "images/loaf-devanture.webp",
          produits: [
            {
              id: "loaf-pain-chocolat",
              nom: "Pain au chocolat",
              prix: "$4.50",
              photo: "images/loaf-pain-chocolat.webp",
              profil: { texture: "feuillete", moment: "matin", gout: "classique", origine: "france", format: "viennoiserie" }
            },
            {
              id: "loaf-danish-courgette",
              nom: "Danish à la courgette",
              photo: "images/loaf-danish-courgette.webp",
              profil: { texture: "feuillete", moment: "midi", gout: "aventureux", origine: "americaine", format: "sale" }
            },
            {
              id: "loaf-pinwheel-pomme",
              nom: "Pinwheel pomme et fromage",
              photo: "images/loaf-pinwheel-pomme.webp",
              profil: { texture: "feuillete", moment: "apresmidi", gout: "aventureux", origine: "americaine", format: "viennoiserie" }
            },
            {
              id: "loaf-market-loaf",
              nom: "Market Loaf",
              photo: "images/loaf-pain.jpg",
              profil: { texture: "moelleux", moment: "matin", gout: "classique", origine: "france", format: "pain" }
            }
          ]
        }
      ]
    }
  ]
};

window.SITE_DATA.toutesBoulangeries = window.SITE_DATA.villes.flatMap(function (ville) {
  return ville.boulangeries.map(function (b) {
    return Object.assign({ ville: ville.nom, villeId: ville.id }, b);
  });
});
