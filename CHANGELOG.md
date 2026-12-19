# Changelog

## Non publié

### Ajouté
- Horodatage de fichiers : date + empreinte SHA-256 couvertes par la signature Falcon (panneau in-page et options).
- Preuve d'horodatage légère (`.qseal-ts.txt`) : empreinte seule, vérifiable avec le fichier original.
- Affichage de la date d'horodatage et contrôle de l'empreinte à la vérification.
- Page de présentation `docs/index.html`, publiée sur https://vexs.me/qseal/ (référencée dans le sitemap de vexs.me).

## v4 — format compact

### Ajouté
- Panneau in-page à deux onglets : Message et Fichier.
- Onglet Fichier : téléversement, nettoyage des métadonnées, chiffrement et signature par cases à cocher, téléchargement du résultat.
- Nettoyage de métadonnées seul, sans chiffrement ni signature.
- Prise en charge WebP (chunks EXIF, XMP, ICCP, bits VP8X) et GIF (commentaires et extensions applicatives, hors bouclage NETSCAPE) en plus de JPEG et PNG.
- Bouton « Parcourir » stylisé aux couleurs du panneau.

### Modifié
- Encodage compact 14 bits par caractère à la place du base64 pour tous les blocs.
- Signature Falcon en binaire brut dans le clair au lieu de base64 dans du JSON.
- Nonce de wrapping supprimé (secret partagé unique par encapsulation ML-KEM).
- Noms de champs à une lettre, KeyID en compact, marqueurs `KEY` / `MSG` / `SIG`.
- Modes Chiffrer / Signer / Chiffrer+Signer remplacés par deux cases à cocher.

### Corrigé
- Le message en clair n'était pas remplacé sur les champs contenteditable : le verrouillage passait `contentEditable="false"` avant l'écriture, ce qui faisait échouer la suppression et l'insertion.

### Retiré
- Section « Chiffrer / signer un fichier » du popup de la barre d'outils (remplacée par l'onglet Fichier).
