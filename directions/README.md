# Trois directions hors logiciel

Thèse testée (voir `../../essais/design-slop.md`) : on sort de la médiane générée en changeant de classe de référence, sans ajouter de design. Les trois pages ont les mêmes contenus : accueil puis extrait d'essai, mêmes chiffres (×38, 12 prédictions, 0 scorée, 3 scellées, 4 934 nœuds, 5 min). Chaque fichier est autonome (CSS et JS inline, polices Google Fonts) et n'importe rien du site actuel, qui reste intact.

| | A · Almanach | B · Carnet | C · Métrologie |
|---|---|---|---|
| Fichier | `a-almanach.html` | `b-carnet.html` | `c-metrologie.html` |
| Classe de référence | Tables de marées, éphémérides, annuaires imprimés | Carnet de laboratoire, cahier d'expériences relié | Catalogue d'instrument de mesure, fiche technique, dessin coté |
| Palette | Papier `#f7f4ee`, encre `#1b1a17`, un seul signal : rouge de correction `#a8261b` (rupture, erreur de formulaire) | Papier `#f6f3ea` sur quadrillage SVG `#dfe1db`, encre, graphite `#4d4b44` pour les notes, bleu tampon `#23408e` = MESURÉ, rouge `#a3241a` = NON MESURÉ et rupture | Blanc cassé `#f4f4f2`, noir `#111`, deux gris ; rouge `#c0160e` réservé à la rupture, l'erreur de formulaire est en noir |
| Typo | Newsreader (prose, titres, chiffres elzéviriens) · Fragment Mono (donnée) · petites capitales pour les têtes | Literata (prose, notes en italique) · Courier Prime (dates, folios, tampons, donnée) | Source Serif 4 (prose, unités en petites capitales) · B612 Mono, police d'écrans de cockpit (origine Airbus selon sa fiche Google Fonts, non revérifiée ici) (donnée) |
| Ornement | Filets seuls : double filet épais-maigre, filets de colonne, points de conduite d'annuaire, lettrine. La trace devient une table de marée (basse mer 284, pleine mer 10 791, marnage ×38) avec sa courbe | Marge rouge et notes en marge, registre à double filet comptable, tampons rotés MESURÉ / NON MESURÉ qui portent le statut de preuve, barres tracées sur le quadrillage | Dessin coté de la trace : références A (profil) et B (IP) tenues constantes, trait de rupture rouge à la station 2, cotes 284 et 10 791 à l'échelle, bulle ×38, cartouche. Le chiffre tiers en trait interrompu (arête cachée) au lieu des hachures |
| Structure gardée | Nav 4 entrées, bande registre en trois colonnes, dernière mesure + trace, index deux colonnes, abonnement, citation | Idem ; la bande registre devient un tableau-registre, chaque section a sa note de marge tirée du texte réel | Idem ; chaque section devient une ligne de catalogue (désignation à gauche, fiche à droite), le registre un tableau de caractéristiques |
| Signature fonctionnelle | La table de marée : la rupture se lit comme une basse mer | Les tampons : le statut de preuve se voit avant le chiffre | Le schéma coté : l'écart de 38 se voit à l'échelle, la tolérance non publiée est écrite |
| Risque | Le plus sage. Peut lire « joli journal » et perdre le côté instrument ; la courbe de marée est une métaphore qu'il faut accepter | Le plus près du pastiche : quadrillage et tampons glissent vite vers le scrapbook. Tient seulement si chaque note et chaque tampon reste vrai et sourcé. Coût d'entretien : une note de marge par section | Le plus radical et le plus cher : chaque figure demande un dessin à la main, deux versions (large, étroite). Lit comme une agence si les dessins se multiplient sans nécessité. La rigueur affichée oblige : « tolérance non publiée » doit un jour devenir une tolérance |
| Pour qui | Le lecteur régulier qui revient voir les échéances : promesse de périodicité, de calendrier, de registre daté | Le lecteur qui veut juger la preuve : chercheurs, journalistes, sceptiques. Promesse de transparence du processus | L'acheteur de données et l'institutionnel : promesse de précision, de spécification, d'instrument vendable |

## Vérifications

- Largeur 728 et 360 px : `scrollWidth` égal à la fenêtre sur les trois pages, aucun élément qui dépasse.
- Contraste mesuré, texte sur fond : A de 6,5 à 15,9:1 ; B de 5,0 à 15,4:1 (placeholder inclus) ; C de 5,4 à 17,2:1. Les couleurs sous 4,5:1 ne servent qu'aux traits.
- Zéro `border-radius`, zéro `box-shadow`, zéro `gradient` (le quadrillage de B est une tuile SVG). Les seuls cercles sont les bulles du dessin technique de C.
- Formulaire : validation maison (vide, incomplet), `aria-invalid`, message lié par `aria-describedby`, état d'envoi, confirmation `role="status"`. La maquette n'envoie rien.
- Milliers en espace fine insécable, ponctuation double avec insécable, pour que « 10 791 » ne se coupe jamais.

Captures : dans le scratchpad de la session, `shots/{a-almanach,b-carnet,c-metrologie}-{728,360}.png`.

## D · Hybride (`d-hybride.html`)

- De C : blanc cassé, noir, filets, Source Serif 4 et B612 Mono, unités en petites capitales, cartouche, schéma coté en SVG statique (large et étroit). De B : tampons MESURÉ (bleu) et NON MESURÉ (rouge) posés avant le chiffre, sur la carte de mesure, les lignes du registre et les panneaux de la figure 1 ; les lignes de comptage portent « compté · JSON », pas un tampon, car compter son registre n'est pas mesurer. De A : Newsreader pour la prose de l'essai et le verdict, rouge de correction `#a8261b` unique pour la rupture, le NON MESURÉ et l'erreur de formulaire.
- Schéma refait pour un lecteur froid : il se lit de gauche à droite comme une phrase (« ce qui ne change pas », navigateur identique, contrôle anti-robot de Cloudflare, ce que le navigateur arrive à lire). Les repères A/B et les stations ont disparu, remplacés par « sans fenêtre → mur » et « avec fenêtre → contenu ». La rupture porte un trait rouge et le mot RUPTURE, « pris pour un robot ». Le cartouche dit « ×38 = 38 fois plus de contenu lisible », la note de marge « tolérance non publiée : une seule mesure, pas de marge d'erreur connue », et une ligne « Comment lire » en prose suit la figure.
- Test « non-technicien », lecture à froid de la figure et de sa ligne (relecture par l'auteur du dessin, pas un lecteur extérieur : à refaire avec une vraie personne) : on garde le même navigateur et on ne change que la fenêtre ; sans fenêtre, le contrôle de Cloudflare le prend pour un robot et ne laisse lire que la page du mur, 284 caractères ; avec fenêtre, il passe et lit toute la page, 38 fois plus. QUOI a cassé : l'accès au contenu, au contrôle. POURQUOI : sans fenêtre, le navigateur ne ressemble pas à un humain. Pour y arriver, il a fallu simplifier le dessin (plus de repères ni de stations numérotées), pas allonger la légende.
- Thèmes : clair par défaut ; sombre en option (bouton « fond noir », mémorisé, ou `?theme=dark`), sans JS pour le dessin, puisque chaque trait lit un token. Contraste du texte mesuré : de 5,4 à 17,2:1 en clair, de 6,8 à 15,7:1 en sombre (rouge et bleu relevés sur fond noir). `scrollWidth` égal à la fenêtre à 728 et 360 px dans les deux thèmes.
- Captures : `shots/d-hybride-{728,360}-{light,dark}.png` (pages entières) et `shots/fig-{728,360}-{light,dark}.png` (schéma seul), dans le scratchpad de la session.

## Heros sur D (`hero-{1,2,3}.html`)

Même page que `d-hybride.html`, seuls l'en-tête et le hero changent ; toggle devenu icône 44 px (feuille à moitié encrée, `aria-pressed`), nav sur une ligne à 360 px, `scrollWidth` égal à la fenêtre à 360, 728 et 1200 px, contraste du texte de 5,4 à 17,2:1 en clair et de 6,8 à 15,7:1 en sombre. Le sigil du site garde sa forme, son talon passe de l'ambre au rouge de correction.

- **H1 · Cartouche** (`hero-1.html`) : le hero est le bloc-titre d'une planche (désignation, objet, établi par, date, planche XR-01 · 1/2, échelle 1:1), le sigil agrandi en marque ; le filet intérieur tombe au milieu de la gouttière, le titre s'aligne sur la colonne du catalogue.
- **H2 · Almanach** (`hero-2.html`) : manchette à double filet, « x-rain » en Newsreader, date et numéro d'édition, la position en chapeau, puis la bande d'état (12 · 0 scorée · 3 scellées · J−58 jusqu'à P12 le 2027-01-31) qui remplace la bande registre du corps.
- **H3 · Instrument** (`hero-3.html`) : titre à gauche avec ×38 en « lecture du jour » tamponnée MESURÉ, à droite la fig. 0, le sigil coté en unités de grille (12, pas de 4, chaîne 5 · 2 · 5, chute de 1 en rouge = la rupture).

Captures : `shots/hero-{1,2,3}-{728,360}-{light,dark}.png` (pages entières) et `-top.png` (en-tête + hero, plus 1200 px), dans le scratchpad de la session.

## Hero final (`hero-final.html`) et portage

- **Composition.** Fusion de H1 et de la fig. 0 de H3 : le hero est une planche encadrée d'un filet de 2 px. Le titre serif et la position tiennent la gauche du champ ; la droite porte la fig. 0, le sigil coté (12, pas de 4, chaîne 5 · 2 · 5, chute de 1 en rouge) ; le cartouche (désignation x-rain, objet « Je mesure l'économie agentique », établi par, date, planche XR-01, échelle 1:1) est calé en bas à droite contre le cadre. Sous 680 px : titre, dessin, puis cartouche sous le dessin. La bande registre reste dans le corps.
- **Fichier.** `hero-final.html` n'est pas écrit à la main : c'est `../index.html` avec CSS et JS en ligne et les liens renvoyés vers `../`, régénéré par `python3 ../../outils/previews.py`. Le site entier porte désormais cette direction ; voir `../README.md`, section « Design decisions ».
- **Captures.** `captures/final/{page}-{360,728,1200}-{light,dark}.png`, 7 pages plus `hero-final`, pages entières.
