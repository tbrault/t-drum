# Changelog

Suivi des évolutions de T-Drum, de la plus récente à la plus ancienne.

Numérotation : une nouvelle fonctionnalité (`feat`) fait monter le numéro du
milieu (1.**1**.0), une correction (`fix`) fait monter le dernier (1.1.**1**).

## 1.19.0 — 2026-12-06

### Modifié

- Créateur de rythmes, repensé pour les longs morceaux :
  - la grille reste collée en bas de l'écran, la partition défile au-dessus
    et se cale sur la mesure qu'on écrit ou qui joue ;
  - quand le morceau a des parties (Intro, Refrain…), une frise les montre
    en haut de l'écran, où elle reste pendant le défilement ; un clic saute
    à la partie. Sans parties,
    les boutons de mesure restent ;
  - la grille se replie (« Replier ») pour lire la partition en entier, et
    se rouvre avec « Modifier » ; le choix est retenu ;
  - la grille porte son bouton d'écoute, des flèches mesure précédente /
    suivante et le numéro de la mesure dans le morceau ;
  - la limite passe de 32 à 400 mesures écrites.

## 1.18.0 — 2026-12-06

### Ajouté

- Créateur de rythmes : export de la partition en PDF (bouton « PDF »). Le
  fichier va dans Téléchargements, avec le titre, le tempo, six lignes de
  portée par page et le numéro de page.
- Créateur de rythmes : parties du morceau (« Intro », « Couplet »,
  « Refrain »…). Le nom se saisit sur la mesure où la partie commence et
  s'affiche au-dessus de la portée, dans l'app comme dans le PDF.

## 1.17.1 — 2026-12-02

### Corrigé

- Créateur de rythmes : au-dessus de 100, le dernier chiffre du tempo était
  caché par les petites flèches du champ. Elles sont retirées (les boutons
  − et + font le même travail), y compris sur le nombre de répétitions. Le
  champ de longueur d'un nouveau morceau est élargi.

## 1.17.0 — 2026-12-01

### Ajouté

- Les parties d'une leçon se déplacent par glisser-déposer, avec la poignée à
  gauche de leur titre. Le temps du geste, toutes les parties se replient : on
  range les titres entre eux, puis chaque partie se rouvre avec ses rythmes.
  Les flèches « monter » et « descendre » disparaissent.

### Corrigé

- Création des rythmes depuis la partition : un exercice numéroté (« 1 »,
  « 2 », « 3 » centré au-dessus de sa première ligne) prend maintenant toutes
  ses lignes, au lieu d'un rythme par ligne. Dix pages sont concernées :
  volume 2, pages 10, 11, 20, 26, 28 et 31 ; volume 4, pages 103, 105, 107 et
  109. Les rythmes déjà créés gardent leur ancien découpage : il faut
  supprimer leur partie et recréer les rythmes depuis la page.

## 1.16.0 — 2026-12-01

### Ajouté

- Créateur de rythmes : une nouvelle page, ouverte depuis l'accueil, pour
  écrire ses propres rythmes. On pose les notes sur une grille (crash, ride,
  charley, toms, caisse claire, grosse caisse, charley au pied) ; un clic pose
  une note, les suivants la changent en accent, en note fantôme (caisse
  claire) ou en charley ouverte, puis l'effacent.
- La partition se dessine au-dessus de la grille, écrite comme dans la
  méthode : cymbales en croix avec la hampe en haut, caisses et pieds avec la
  hampe en bas.
- Le rythme s'écoute en boucle avec de vrais sons de batterie, au tempo voulu ;
  une note posée pendant l'écoute s'entend au tour suivant.
- Réglages : mesure (2/4 à 12/8) et découpage (croches, doubles croches,
  triolets, sextolets).
- Seize styles pour ne pas partir d'une grille vide : rock, pop, hard rock,
  metal à la double pédale, punk, disco, funk, hip-hop, reggae, shuffle, jazz,
  blues en 12/8, ballade en 6/8, bossa nova, valse. On choisit la longueur du
  morceau, en mesures ou en minutes : le créateur le compose en phrases de
  huit mesures, le rythme puis un break, qu'on modifie ensuite à sa guise.
- Morceaux longs : un rythme peut avoir jusqu'à 32 mesures écrites, et chacune
  se joue autant de fois qu'on veut (jusqu'à 99). Quatre mesures écrites
  suffisent pour un morceau de 2 minutes. La durée totale est affichée ; la
  partition note « × 7 » au-dessus d'une mesure répétée, et pendant l'écoute
  on voit quelle mesure joue et à quel tour elle en est.
- On écrit une mesure à la fois : on la choisit dans la bande sous la
  partition ou en cliquant dessus dans la partition. Chaque mesure peut être
  dupliquée, vidée ou supprimée.
- L'écoute part de la mesure choisie ; en choisir une autre pendant l'écoute
  fait repartir la musique de là, pour réécouter le passage qu'on écrit.
- Un rythme écrit se range dans une leçon : il y apparaît avec sa partition,
  son tempo et sa maîtrise, comme les autres. Un clic sur sa partition rouvre
  le créateur.

## 1.15.0 — 2026-11-30

### Ajouté

- Objectifs pour valider le niveau : les niveaux 8 à 21 ont maintenant les
  leurs (98 objectifs), recopiés des captures « Recap » de la formation.
  Seuls les niveaux 22 et 23 n'en ont pas : leur capture n'existe pas.
- Indications automatiques sous les objectifs que l'app sait mesurer : les
  binaires, les solos et deux marches à connaître par cœur (une seule page
  suffit quand le morceau en occupe deux), le tempo de tous les rythmes
  (niveau 8), et « toutes les leçons terminées » (niveaux 17, 18 et 21).
  Les autres objectifs se cochent à la main.

## 1.14.2 — 2026-11-28

### Corrigé

- Rythmes créés depuis une partition : les lignes placées sous un titre
  « THEME » ou « MARCHE » ne font plus qu'un seul exercice, comme c'était
  déjà le cas pour les binaires et les solos. Avant, chaque ligne devenait
  un exercice à part (exemple : le thème de la page 180 et les marches des
  pages 23 et 24, leçon 7-5). 112 pages sont redécoupées ; le rythme créé
  porte le titre du morceau (« Thème », « Thème A », « Marche »). Les
  rythmes déjà créés ne bougent pas.

- Vidéos des niveaux 8 à 23 : elles s'affichaient « Vidéo absente ». L'app
  ne les cherchait que dans le dossier `videos/` du projet, où seul le
  niveau 7 avait été copié ; les autres niveaux sont restés dans le dossier
  `videos` du Bureau. Le dossier du projet pointe maintenant vers eux par
  des raccourcis (réglage du Mac, hors dépôt).
- 20 leçons (13-12, 18-10, 19-13, 19-14, 20-5, 20-7, 20-9, 20-11, 20-16,
  21-5, 21-7, 21-11, 22-2, 22-14, 22-15, 22-16, 23-1, 23-9, 23-17, 23-20)
  ont leur vidéo rangée à côté des dossiers de volume, pas dedans : l'app
  va maintenant la chercher au bon endroit.

## 1.14.1 — 2026-11-26

### Corrigé

- Leçon 7-18 : elle affichait la partition du Solo 4 (page 16) alors
  qu'elle fait travailler le Solo 5. Elle ouvre maintenant la page 17, et
  son objectif parle du Solo 5. Les consignes de la formation répètent
  celles de la 7-17 ; c'est la vidéo qui montre le Solo 5.
- Leçon 7-16 : ses consignes étaient celles de la 7-17. Elles sont
  recopiées de la bonne capture : pages 14 et 15 du volume 4, avec leur
  échauffement et leur objectif (indépendance des 4 membres, caisse claire
  et grosse caisse en alternance).
- Les consignes des 16 autres leçons du niveau 7 ont été comparées à leurs
  captures : elles sont identiques.

## 1.14.0 — 2026-11-26

### Ajouté

- Objectifs d'un niveau : sur la page du niveau, une ligne « Objectifs pour
  valider le niveau » avec un compteur (« 3 sur 8 »). Elle est repliée, pour
  laisser les leçons juste en dessous ; un clic l'ouvre. La liste reprend
  le récapitulatif de la formation, chaque ligne se coche à la main et les
  cases cochées sont gardées avec la progression.
- Sous les lignes mesurables, l'app affiche ce qu'elle sait déjà, en vert
  quand c'est atteint : le nombre de rythmes du niveau au tempo demandé,
  les rythmes d'une page notés « Par cœur », le tempo et la note d'un
  morceau (« Binaire 10 : 80 BPM, noté 4 sur 5 »), les leçons validées d'un
  volume. Ces indications renseignent, elles ne cochent rien.
- Seul le niveau 7 a ses objectifs pour l'instant (8 lignes) : ceux des
  autres niveaux restent à recopier depuis leur récapitulatif.

### Corrigé

- Date du jour : l'app relit la date quand elle revient au premier plan (et
  chaque minute). Restée ouverte depuis la veille, elle affichait encore
  les révisions et les leçons proposées d'hier ; il fallait la fermer et
  la rouvrir.
- Calendrier : sa taille ne change plus selon le jour choisi. Un titre de
  leçon long dans la colonne de droite le rétrécissait.

## 1.13.0 — 2026-11-22

### Modifié

- Titres des 17 niveaux : chacun suit le même ordre, un volet par volume
  de la méthode — la caisse claire, la batterie en binaire, puis le
  ternaire (jazz, ou les musiques afro-cubaines et brésiliennes des
  derniers niveaux) — avec ce que le niveau apporte de nouveau sur chacun.
  Exemple : « Moulins et nuances · breaks mains-pieds · triolets jazz ».
  Deux niveaux se comparent ainsi d'un coup d'œil.

## 1.12.0 — 2026-11-22

### Modifié

- Nouveaux titres pour les 304 leçons et les 17 niveaux, écrits d'après les
  partitions et les consignes. Chaque titre commence par le genre de
  l'exercice (Rythmes, Binaire N, Solo N, Breaks, Coordination,
  Indépendance, Caisse claire, Thème, Marche), suivi du style de musique
  quand il est prouvé, puis de ce qu'on y travaille : « Binaire 21
  shuffle-rock : cycles et breaks », « Solo 12 valse jazz : rythmes et
  breaks en 3/4 », « Rythmes afro-cubains : bembé et clave en 6/8 ».
- Le style n'est écrit que s'il est imprimé sur la page, dit par le
  professeur dans les consignes, ou évident à l'écriture (chabada = jazz).
  Sinon le titre décrit le rythme, sans style.
- Les morceaux gardent leur numéro imprimé (« Binaire 24 », « Solo 14 »),
  que plusieurs anciens titres ne donnaient pas.
- Un titre personnalisé dans l'app garde la priorité sur ces nouveaux
  titres.

### Corrigé

- Partitions des annexes : les 25 leçons qui renvoient au livret d'annexes
  affichaient toutes la même page (la « Marche Brésil »). Chacune ouvre
  maintenant sa page : le Boléro de Ravel (8-8), le bembé (18-10, 19-13,
  19-14), la rumba et le cascara (niveau 20), « Back Bone » et le frevo
  (niveau 22), « Le Train » (niveau 23)… Une leçon sur plusieurs pages
  d'annexes les affiche toutes, avec leur numéro.

## 1.11.0 — 2026-11-22

### Modifié

- Barres de progression : chaque barre (accueil, carte d'un niveau, page
  d'un niveau) est en trois morceaux aux couleurs des statuts — bleu pour
  les leçons maîtrisées, vert pour les validées, ambre pour celles en
  cours. Sa longueur totale reste le pourcentage affiché (une leçon en
  cours compte pour moitié).
- Compteurs : « acquises » est remplacé par deux nombres, validées et
  maîtrisées, à l'accueil comme sur les niveaux.

## 1.10.0 — 2026-11-22

### Ajouté

- Accueil : un bloc « Aujourd'hui » en haut de l'écran. Il liste les leçons
  à réviser, la plus urgente d'abord (les plus en retard, puis les validées
  avant les maîtrisées), et propose des leçons à travailler, chaque fois
  avec la raison : la leçon en cours délaissée depuis le plus longtemps, et
  une nouvelle leçon quand il y a moins de 3 leçons en cours. Une leçon
  jouée aujourd'hui ou hier n'est pas proposée.
- Alerte de révisions : sur toutes les pages sauf l'accueil, une pastille
  en haut à droite indique le nombre de révisions à faire ; un clic ramène
  à l'accueil, qui les liste. Elle se secoue brièvement toutes les
  10 secondes.
- Révision notée : sur une leçon à réviser, un bandeau demande comment ça
  s'est passé. « Réussie » passe au délai suivant, « Difficile » refait le
  même délai, « Ratée » ramène la leçon dans 3 jours. Chaque bouton annonce
  le délai qu'il donne.

### Modifié

- Statut : le tempo ne suffit plus. Une leçon est « Validée » quand tous
  ses rythmes atteignent le tempo minimal et sont notés au moins 4 (« Tenu
  sur la durée ») ; « Maîtrisée » de même au tempo maximal. Les leçons dont
  des rythmes sont notés en dessous de 4 repassent « En cours ».
- Révisions : deux calendriers au lieu d'un. Une leçon validée, encore
  fragile, revient à 3, 7, 14 puis 30 jours ; une leçon maîtrisée à 7 et
  21 jours, puis 2, 4 et 8 mois. Le calendrier repart de son premier délai
  à chaque passage à « Validée » ou « Maîtrisée ».
- Une séance de pratique ne compte plus toute seule comme une révision :
  c'est la note donnée qui fait avancer le calendrier.
- Couleurs des révisions : vert pour une leçon validée, bleu pour une leçon
  maîtrisée, à l'accueil, sur la leçon et dans le calendrier (un point par
  couleur sur le jour).

## 1.9.0 — 2026-11-15

### Modifié

- Accompagnement : les sons de synthèse sont remplacés par de vrais
  enregistrements, note par note — piano à queue, Rhodes de 1977,
  contrebasse jouée aux doigts, basse électrique, guitare électrique,
  trompette. La guitare saturée est la vraie guitare passée dans un ampli
  simulé (saturation et haut-parleur).
- Son plus propre : la sortie n'écrase plus la musique. Elle est un peu
  moins forte qu'en 1.8.0 ; le volume se rattrape sur le Mac ou le casque.
- Échantillons : environ 7 Mo embarqués dans l'app, sources et licences dans
  public/sons/CREDITS.md. Ils se régénèrent avec
  `python3 -I scripts/telecharger-sons.py`.

## 1.8.0 — 2026-11-14

### Ajouté

- Accompagnement : le casque d'un rythme ouvre un lecteur en bas de l'écran
  qui joue de vrais instruments enregistrés, sans batterie, pour travailler
  le rythme en musique. Six styles, proposés d'après la leçon et retenus
  pour chaque rythme : rock (guitare saturée, basse), pop (piano, basse),
  funk (guitare claire, piano électrique, basse), shuffle blues (guitare
  saturée, basse), jazz swing et valse jazz en 3/4 (piano, contrebasse,
  trompette qui joue la mélodie un tour sur deux).
- Un morceau propre à chaque binaire et solo : sa structure est lue sur la
  partition (mesures de groove, mesures répétées « % », breaks : les mesures
  où le charleston s'interrompt) et la musique la suit — elle se répète sur
  un « % », tient l'accord sans s'arrêter sur un break, finit sur un accord
  après la dernière mesure. Un break d'ouverture se joue seul, juste après
  les quatre clics du décompte. La tonalité, la grille d'accords de chaque
  ligne et les motifs des instruments sont tirés d'après le nom du morceau :
  le Binaire 11 et le Binaire 12 n'ont pas la même musique, et chacun sonne
  toujours pareil.
- Le lecteur affiche la structure en petits blocs et la tonalité. Un clic
  sur un bloc corrige sa mesure (groove, break, mesure répétée) ; la
  correction est gardée avec le rythme.
- Longueur calée sur le morceau : les mesures sont comptées sur la
  partition ; l'accompagnement joue ce nombre de mesures puis s'arrête. La
  longueur se corrige avec − et +, ou passe en boucle sans fin.
- Son fort, fait pour passer par-dessus la batterie : compresseur, limiteur
  et arrondi des crêtes en sortie (pas de saturation). Le clic (décompte,
  métronome) passe par la même sortie et reste audible par-dessus.
- Tempo réglable pendant la lecture, mesure de décompte, clic de métronome
  et volume. « Noter ce tempo » enregistre le tempo joué comme tempo atteint
  du rythme.
- Échantillons : banque Musyng Kite (CC BY-SA 3.0), environ 2 Mo, embarqués
  dans l'app (voir public/sons/CREDITS.md).

## 1.7.0 — 2026-11-14

### Ajouté

- Partitions : chaque leçon affiche les pages de la méthode indiquées par
  ses consignes (carte « Partition » sous la vidéo). Un clic ouvre la page
  en grand, avec les flèches pour passer d'une page à l'autre.
- Exercices repérés automatiquement sur chaque page. « Créer les rythmes de
  la page » ajoute d'un coup un rythme par exercice, rangés dans une partie
  « Page N », chacun avec sa partition.
- Partition dans la carte d'un rythme : l'exercice s'affiche sous ses
  réglages. La note de musique d'un rythme ouvre la page pour lui associer un
  exercice (clic sur un cadre, ou cadre tracé à la main si le découpage
  automatique est faux). « Masquer les partitions » replie tous les
  exercices.
- Un binaire ou un solo est un seul exercice, même sur plusieurs lignes ou
  sur deux pages : ses lignes sont réunies en un cadre (titres des pages lus
  automatiquement), et le rythme créé porte son titre (« Binaire 9 »,
  « Solo 4 »).
- La liste s'intitule « Rythmes, binaires et solos ».

### Modifié

- Supprimer une partie supprime aussi ses rythmes, après un second clic de
  confirmation qui indique combien de rythmes partent avec elle.

## 1.6.1 — 2026-11-14

### Corrigé

- Vidéo en plein écran : quitter le plein écran de la vidéo ne fait plus
  sortir l'app du plein écran si elle y était déjà.

## 1.6.0 — 2026-11-14

### Corrigé

- Vidéo en plein écran : la barre de séance ne s'affiche plus par-dessus la
  vidéo, et la page ne dépasse plus en bas de l'écran.
- Chaque page s'ouvre en haut, au lieu de garder la hauteur de défilement de
  la page précédente.

### Modifié

- Tailles de texte alignées sur une échelle fixe (12, 14, 16, 18, 20, 24,
  30, 36, 48 px) : plus aucun texte en 10 ou 11 px.
- Passe d'interface sur toute l'app, selon les principes de Refactoring UI :
  les panneaux, cartes et lignes se distinguent par leur teinte et leur
  espacement plutôt que par des bordures ; le bouton du chrono est le seul
  bouton plein de la page, les autres sont plus discrets ; deux graisses de
  texte au lieu de quatre ; les champs de saisie sont des zones en creux.
- Calendrier et « À réviser » : le titre de la leçon s'affiche à côté de son
  numéro.
- Couleurs : la palette charbon et ambre est conservée. Les statuts ont une
  pastille teintée (ambre, vert, bleu) et la corbeille rougit au survol.
- Barres de progression : le fond de la barre est visible partout, y compris
  sur la page d'un niveau.
- Le quadrillage du fond est retiré.
- Survols plus marqués sur ce qui se clique : la ligne survolée change de
  teinte et prend un trait ambre à gauche.
- Champs de nom visibles : le nom d'un rythme a un fond de champ, et une
  partie sans nom montre son emplacement vide. Après « Ajouter un rythme »
  ou « Ajouter une partie », le curseur est déjà dans le champ du nom.
- Page d'une leçon : un titre « Leçon » au-dessus de la vidéo, aligné sur le
  titre « Rythmes ».

## 1.5.0 — 2026-11-14

### Ajouté

- Parties dans une leçon : des cartes repliables qui regroupent les rythmes
  (ex. « Page 22 », « Indépendance »). Leur nom se modifie d'un clic, les
  flèches les montent ou les descendent, et un rythme se glisse d'une partie
  à l'autre. Les ciseaux d'un rythme coupent la liste à cet endroit : lui et
  les suivants passent dans une nouvelle partie. Supprimer une partie garde
  ses rythmes.
- Statut automatique : « En cours » dès qu'un temps est enregistré,
  « Validée » quand tous les rythmes atteignent le tempo cible minimal,
  « Maîtrisée » quand ils atteignent le maximal. Sous le statut, une ligne
  indique ce qu'il manque pour le suivant. Les rares leçons sans tempo cible
  gardent un statut à choisir.

- Titres courts pour les 304 leçons et nouveaux titres pour les 17 niveaux :
  chacun dit ce que la leçon ou le niveau fait travailler (ex. « Accents
  déplacés en frisé et en roulé »), à la place du texte des objectifs. Un
  titre personnalisé garde la priorité.

### Modifié

- Page d'une leçon repensée : une barre de séance reste en haut de l'écran
  (chrono, temps cumulé, ajout de temps, historique, tempo cible), les
  rythmes prennent la grande colonne, et la vidéo, les consignes et les notes
  sont rangées sur le côté. Le mot « Pratique » disparaît.
- Rythmes sur une seule ligne, plus aérés ; le tempo prend la couleur du
  statut correspondant (ambre sous le tempo minimal, vert au minimal, bleu au
  maximal).
- Les champs de saisie n'affichent plus de texte d'aide.
- L'ancien statut « Acquise » devient « Validée » ou « Maîtrisée » selon les
  tempos saisis. Les révisions espacées démarrent à la première validation.
- Couleurs : panneaux et cartes mieux séparés, textes discrets plus lisibles,
  repère visible sur l'élément actif au clavier.
- La fenêtre s'ouvre plus large (1320 × 860).

## 1.4.0 — 2026-11-14

### Modifié

- Barème de maîtrise d'un rythme : le cran 2 devient « Enchaîné sans erreur »
  (au lieu de « Joué lentement, sans erreur ») et le cran 4 « Tenu sur la
  durée » (au lieu de « Fluide et régulier »). Le cran 5 s'appelle simplement
  « Par cœur ». La vitesse reste notée dans le BPM ; les notes déjà saisies ne
  changent pas.

## 1.3.0 — 2026-11-14

### Ajouté

- Page d'un niveau : chaque leçon affiche le tempo le plus bas et le plus haut
  atteints (tous rythmes confondus) et le temps total passé dessus.

## 1.2.0 — 2026-11-14

### Ajouté

- Titres modifiables : un clic sur le titre d'un niveau (page du niveau) ou
  d'une leçon (page de la leçon) permet de le renommer. Le nouveau titre
  apparaît aussi sur la carte du niveau à l'accueil et dans la liste des
  leçons. Effacer le titre rétablit celui d'origine.

## 1.1.0 — 2026-11-14

### Ajouté

- Réorganisation des cartes de rythmes d'une leçon par glisser-déposer : une
  poignée à gauche de chaque carte permet de la déplacer dans la liste. Le
  nouvel ordre est sauvegardé avec la progression.
- Ce changelog.

## 1.0.0 — 2026-11-14

Première version numérotée de l'app.

### Ajouté

- Numéro de version affiché en bas de l'accueil.

### Déjà présent avant la numérotation

- Tableau de bord, vues niveau et leçon pour les niveaux 7 à 23.
- Suivi par leçon : statut, notes, rythmes (BPM et maîtrise).
- Sessions de pratique, calendrier et révisions espacées.
- Lecture des vidéos de leçon, avec plein écran.
