# QSeal — installation

Extension locale de chiffrement/signature post-quantique (ML-KEM-768 + ML-DSA-65).
Aucun serveur, aucun réseau : tout reste sur ta machine. Ce n'est pas une démo :
toute la crypto est réelle et testée de bout en bout (génération de clés,
chiffrement, déchiffrement, signature, vérification).

## Chrome / Chromium / Brave / Edge — installation permanente

C'est déjà permanent, pas de piège ici :
1. `chrome://extensions`
2. Activer "Mode développeur" (en haut à droite)
3. "Charger l'extension non empaquetée" → sélectionner le dossier `chrome/`

Reste installée tant que tu ne la retires pas toi-même, même après redémarrage.

## Firefox — installation permanente

Firefox release (grand public) **exige** une signature Mozilla pour toute
extension installée de façon permanente — ce n'est pas une limite que j'ai
mise, c'est une politique de la plateforme, donc je préfère être honnête
plutôt que te vendre un faux contournement. Deux vraies options :

**Option A — Firefox Developer Edition / Nightly / ESR (gratuit, 2 min, permanent)**
1. Télécharger Firefox Developer Edition ou Nightly (recommandé si tu veux
   garder ton Firefox normal à côté, ils s'installent en parallèle)
2. `about:config` → chercher `xpinstall.signatures.required` → mettre à `false`
3. `about:addons` → icône engrenage → "Installer un module depuis un fichier"
   → sélectionner `qseal-firefox.xpi`
4. Reste installée en permanence, plus besoin de recharger à chaque session.

**Option B — signer toi-même pour ton Firefox normal (gratuit, permanent, ~5 min)**
1. Compte gratuit sur https://addons.mozilla.org → générer une clé API
   (JWT issuer + secret) sur https://addons.mozilla.org/developers/addon/api/key/
2. `npm install -g web-ext`
3. Depuis le dossier `firefox/` :
   `web-ext sign --api-key=TA_CLE --api-secret=TON_SECRET --channel=unlisted`
4. web-ext te sort un `.xpi` signé par Mozilla → double-clic dessus ou
   glisser-déposer dans Firefox → installation permanente, normale, comme
   n'importe quelle extension du store.

(Je ne peux pas faire cette étape à ta place : la signature exige tes propres
identifiants Mozilla, personnels et gratuits.)

## Utilisation

- Clique l'icône QSeal dans la barre d'outils → ton identité (paire de clés) a été
  générée automatiquement. "Copier ma clé publique" pour la partager.
- Colle une clé publique reçue (bloc `-----BEGIN QSEAL PUBLIC KEY-----`) dans la
  popup ou les options → elle est ajoutée à ton trousseau.
- **Pseudo associé aux clés** : quand une clé publique est détectée automatiquement
  sur une page (chat, forum...), QSeal essaie de deviner le pseudo de son
  propriétaire à partir du nom affiché à côté (heuristique — pas garanti à 100%).
  Tu peux le corriger à tout moment en cliquant sur la pastille bleue de la clé,
  ou dans le menu déroulant sur un message déchiffré/vérifié (champ "pseudo
  associé"), ou dans les options.
- Dans n'importe quel champ de texte d'une page, un petit bouton bleu apparaît en
  focus → clique dessus pour chiffrer/signer le texte du champ avant envoi.
- Les blocs QSeal détectés sur une page (clés, messages, textes signés) sont
  automatiquement analysés : une petite pastille apparaît juste à côté avec le
  statut (cadenas vert = signature valide, rouge = invalide, gris = clé
  inconnue, orange = chiffré mais pas ta clé). Clique la pastille pour le détail.

## Thème clair / sombre

Réglable dans Options, à côté du sélecteur de langue : Clair, Sombre, ou
Automatique. En mode automatique :
- **Sur les pages web** (badges, panneaux, bouton flottant) : QSeal regarde la
  vraie couleur de fond de la page que tu visites (pas juste la préférence de
  ton système) et s'adapte en conséquence — sombre sur un site en dark mode,
  clair sur un site classique.
- **Dans la popup et les options** (qui n'ont pas de "page" de référence) :
  suit la préférence claire/sombre de ton système d'exploitation.

## Langues

L'interface (popup, options, panneaux sur les pages) est disponible en
français, anglais, espagnol, allemand et portugais. La langue est détectée
automatiquement à partir de celle de ton navigateur, avec un sélecteur manuel
dans Options en haut à droite si tu préfères une autre langue — ce choix est
mémorisé et se synchronise aussi entre tes appareils. Les traductions autres
que le français sont de bonne qualité mais pas relues par un locuteur natif ;
si tu repères une formulation bizarre, dis-le et je corrige.

## Reconstruire depuis les sources

```
npm install
npm run build
```

Produit `dist-chrome/` et `dist-firefox/`.

## Découverte automatique de clé (partage invisible)

Activé par défaut, désactivable dans Options → Réglages. Quand tu écris ton
premier message sur un nouveau site, QSeal ajoute silencieusement ta clé
publique — encodée en caractères Unicode invisibles (largeur nulle) — à la fin
de ce message, sans rien changer à ce que tu vois ni à ce que tu tapes. Un
correspondant qui utilise aussi QSeal la détecte automatiquement à la
réception ; quelqu'un sans QSeal, ou le site lui-même, ne voit qu'un message
normal.

**Réglage par site** : dans Options → Réglages → "Exceptions par site", tu
peux forcer le partage invisible à activé ou désactivé pour un site précis
(par exemple le désactiver sur un site sensible même si le réglage général est
activé, ou l'inverse).

**Clé temporaire par site** : à chaque nouveau site visité, ou à chaque
rechargement de page, une nouvelle clé est générée spécialement pour ce
partage invisible (au lieu de toujours réutiliser ta clé principale) — ça
limite la corrélation entre les sites que tu visites. Si personne ne
l'utilise, elle est remplacée sans être gardée au rechargement suivant. Si
quelqu'un déchiffre effectivement un message avec, elle est automatiquement
conservée (pour pouvoir lire d'éventuelles réponses tardives) et apparaît
alors dans Options → Clés → "Clés temporaires". Ces clés éphémères
n'apparaissent jamais dans le sélecteur "Signer en tant que" (elles sont
internes au mécanisme invisible, pas destinées à signer des messages
normaux).

**Commande manuelle `/clesp`** : tape `/clesp` n'importe où dans un champ de
texte, ça se remplace automatiquement par le bloc de clé publique visible de
ton identité principale — un raccourci rapide en complément du bouton
"Copier ma clé publique" et du partage invisible automatique.

Limites honnêtes à connaître :
- Ce n'est **pas** de la vraie stéganographie indétectable : une inspection
  technique du texte brut révèle des caractères invisibles inhabituels. C'est
  discret pour un usage courant, pas un mécanisme d'anonymat garanti.
- **Technique** : encode la clé avec 4 caractères Unicode de largeur nulle du
  plan de base (U+200B, U+200C, U+200D, U+2060). Une variante plus compacte a
  été testée puis abandonnée (bloc "Tags" du plan 14, ~56 % de données en
  moins) : bien qu'invisible selon la norme Unicode elle-même
  (`Default_Ignorable_Code_Point`), elle s'est affichée en carrés vides
  ("tofu") dans plusieurs interfaces réelles qui ne la supportent pas
  correctement — testé en conditions réelles, pas juste en théorie. La
  version actuelle est plus volumineuse mais confirmée réellement invisible.
- Certains sites nettoient les caractères invisibles avant l'envoi
  (normalisation Unicode, filtres anti-spam) — sur ces sites-là, le partage
  silencieux ne fonctionne simplement pas, sans moyen de le savoir à l'avance.
- Ne se déclenche qu'une fois par site (pas à chaque message, pour ne pas
  alourdir chaque envoi), et seulement si le champ est vide au moment du focus
  (jamais sur un brouillon déjà commencé).
- Le partage manuel (bouton "Copier ma clé publique", bloc visible, ou
  `/clesp`) reste toujours disponible pour les cas où l'automatique ne marche
  pas.

## Partage entre plusieurs appareils

- **Contacts (clés publiques connues)** : synchronisés automatiquement entre tes
  appareils via la synchronisation de ton navigateur (`storage.sync` — le même
  mécanisme que tes marque-pages/mots de passe synchronisés). Ce sont des données
  publiques (clés publiques + pseudos), donc pas de souci à les laisser transiter
  par la sync Google/Mozilla. Limite à connaître : Chrome plafonne `storage.sync`
  à ~100 Ko et 8 Ko par contact — largement de quoi tenir une vingtaine de
  contacts, au-delà QSeal continue de fonctionner mais uniquement en local sur
  l'appareil concerné (pas d'erreur bloquante, juste plus de sync pour les
  nouveaux contacts tant que la place manque).
- **Identités (clés privées)** : restent **volontairement locales**, jamais
  envoyées à la sync du navigateur — c'est le cœur de la promesse "rien ne sort
  de l'appareil" du projet. Pour les emmener sur un autre appareil : Options →
  "Sauvegarde & transfert entre appareils" → export d'un bloc chiffré par mot de
  passe (Argon2id + AES-256-GCM) → tu le copies toi-même vers l'autre appareil
  (fichier, clé USB, gestionnaire de mots de passe...) → import avec le même mot
  de passe. Personne d'autre que toi ne voit passer ce bloc.

## Pseudos multiples pour une même clé

Si la même clé publique est revue sous un pseudo différent (quelqu'un change de
pseudo, ou utilise un nom différent sur un autre site), QSeal ne l'écrase pas :
il garde le nom que tu as choisi/vu en premier, et ajoute les autres pseudos
observés dans un historique ("aussi vu comme : ...") visible dans les options,
sous le nom du contact.

## Limites connues

Projet personnel, non audité par un tiers. Bon niveau de "hygiène post-quantique"
pour un usage courant, mais pas un remplaçant de PGP/Signal audités pour des
enjeux critiques. La détection automatique du pseudo est une heuristique DOM
(cherche les classes/attributs usuels type `username`, `author`, `handle`...) :
ça marche bien sur les interfaces de chat/forum classiques, mais reste
approximatif sur des sites très custom — d'où la correction manuelle toujours
disponible en un clic.

