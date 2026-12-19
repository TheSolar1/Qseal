# QSeal

Extension navigateur (Firefox / Chrome) de chiffrement, de signature et d'horodatage post-quantiques, 100 % locale : aucune donnée, clé ou message ne quitte l'appareil.

Site : https://vexs.me/qseal/

- Chiffrement hybride **ML-KEM-512 + AES-256-GCM**
- Signatures **Falcon-512**
- Partage de clé publique furtif via caractères Unicode invisibles
- Contacts synchronisés (données publiques uniquement), sauvegarde chiffrée par mot de passe
- Interface en français, anglais, espagnol, allemand, portugais

## Installation

**Firefox** — `about:debugging` → « Ce Firefox » → « Charger un module temporaire » → sélectionner `firefox/manifest.json`.

**Chrome** — `chrome://extensions` → activer le mode développeur → « Charger l'extension non empaquetée » → dossier `chrome/`.

## Utilisation

Un bouton QSeal apparaît près des champs de saisie. Le panneau a deux onglets :

- **Message** — cases Chiffrer / Signer, choix des destinataires, identité signataire, signature visible ou furtive.
- **Fichier** — nettoyage des métadonnées, chiffrement, signature et horodatage, téléchargement du résultat.

### Horodatage de fichiers

Cocher « Horodater » ajoute à l'enveloppe signée la date (ISO 8601) et l'empreinte SHA-256 du fichier : la signature Falcon couvre donc la date. « Preuve légère » (signature seule, sans chiffrement) ne signe que l'empreinte, sans embarquer le fichier, et produit un `.qseal-ts.txt`. La vérification se fait dans l'onglet Fichiers des options ; pour une preuve légère, joindre le fichier original pour comparer l'empreinte.

La date vient de l'horloge du signataire : elle prouve qui a scellé le fichier et qu'il n'a pas changé depuis, pas la date face à un tiers (pas d'autorité d'horodatage RFC 3161).

Le nettoyage de métadonnées seul (sans chiffrer ni signer) est possible : décocher Chiffrer et Signer, laisser « Nettoyer les métadonnées ». Formats gérés : JPEG, PNG, WebP, GIF (l'extension de bouclage des GIF animés est préservée).

## Format des blocs (v4)

Les blocs utilisent un encodage compact sur 14 bits par caractère (idéogrammes CJK, plage U+4E00) au lieu du base64 sur 6 bits.

| Bloc | v2 (base64) | v4 |
|---|---|---|
| Clé publique | 2397 | 1025 |
| Chiffré + signé, 1 destinataire | 2606 | 966 |
| Chiffré seul | ~1700 | 583 |
| Signature visible (message court) | 1075 | 526 |

Le plancher restant est incompressible : 440 caractères pour l'encapsulation ML-KEM et ~382 pour la signature Falcon.

Autres réductions du format v4 : signature en binaire brut dans le clair (au lieu de base64 dans du JSON), suppression du nonce de wrapping (chaque encapsulation ML-KEM produit un secret partagé unique, donc un nonce constant est sûr), noms de champs à une lettre, KeyID en compact, marqueurs raccourcis (`KEY`, `MSG`, `SIG`).

**Compatibilité** : la v4 lit les blocs v2 et v3. L'inverse est faux — un correspondant sur une ancienne version ne pourra pas lire les nouveaux blocs.

## Structure

```
firefox/    build Manifest V3 (scripts de fond)
chrome/     build Manifest V3 (service worker)
```

Les deux dossiers partagent `background.js`, `content.js`, `popup/` et `options/` ; seul le `manifest.json` diffère.

## Confidentialité

QSeal ne collecte aucune donnée : l'extension ne fait aucun appel réseau, sans compte, sans mesure d'audience ni publicité.

- **Clés privées** : stockées dans le stockage local de l'extension (`storage.local`), jamais synchronisées. Elles sont protégées par le profil du navigateur, pas par un mot de passe. Les sauvegardes exportées sont chiffrées (Argon2id + AES-256-GCM).
- **Contacts** (clés publiques) et préférences : copiés dans `storage.sync`, donc synchronisés par le compte du navigateur (Firefox ou Google) si la synchronisation est activée.
- **Contenu des pages** : QSeal lit seulement le champ où on l'utilise et les blocs QSeal affichés, uniquement dans le navigateur. Rien n'est conservé ni transmis.
- **Presse-papiers** : écriture seulement au clic sur « Copier », jamais de lecture.
- Désinstaller l'extension supprime ses données locales. Les contacts et préférences déjà synchronisés peuvent rester dans le compte du navigateur.

## Composants tiers

`background.js` inclut les bibliothèques [@noble/post-quantum](https://github.com/paulmillr/noble-post-quantum), [@noble/ciphers](https://github.com/paulmillr/noble-ciphers), [@noble/hashes](https://github.com/paulmillr/noble-hashes) et [@noble/curves](https://github.com/paulmillr/noble-curves), sous licence MIT, copyright (c) Paul Miller.

## Avertissement

Projet non audité. À ne pas utiliser seul pour des enjeux critiques.
