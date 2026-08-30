# QSeal

Extension navigateur (Firefox / Chrome) de chiffrement et de signature post-quantiques, 100 % locale : aucune donnée, clé ou message ne quitte l'appareil.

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
- **Fichier** — nettoyage des métadonnées, chiffrement et signature, téléchargement du résultat.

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
firefox/    build Manifest V2
chrome/     build Manifest V3
```

Les deux dossiers partagent `background.js`, `content.js`, `popup/` et `options/` ; seul le `manifest.json` diffère.

## Avertissement

Projet personnel non audité. À ne pas utiliser seul pour des enjeux critiques.
