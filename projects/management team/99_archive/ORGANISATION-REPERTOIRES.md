# Organisation des répertoires projets

Référence du management team. Ce document décrit comment les projets sont rangés dans `D:\Github\openBot\projects\`.

## Principe

Le panneau gauche d'OpenBot est la source de vérité. Le disque reprend cette hiérarchie à l'identique.

- Un projet = un canal = un dossier.
- Section « Projets » = racine de `projects\`.
- Catégories et sous-catégories du panneau = sous-dossiers de `projects\`.
- Une catégorie ne contient jamais de fichiers de projet : elle sert seulement à regrouper.

## Hiérarchie actuelle

```
projects\
├── management-team\              (canal, à la racine « Projets »)
├── work\                         (catégorie)
│   ├── DMIRE\                    (sous-catégorie)
│   │   └── abak\                 (canal « abak »)
│   ├── CSS\
│   │   ├── Priorisation-actions-SST\   (canal « Priorisation-actions-SST »)
│   │   └── Programme de prévention\    (canal « Programme de prévention »)
│   ├── DRI\                      (vide)
│   └── Work Archives\            (vide)
└── Perso\                        (catégorie)
    ├── Informatique\
    │   └── IP-Cam-IS-Access\     (canal « IP-Cam-IS-Access »)
    └── Perso Archives\           (vide)
```

## Règles de nommage

- Le nom du dossier projet reprend le nom du canal, sans tirets ajoutés.
- Pas de nom en double, pas de dossier avec le même nom à deux endroits.
- Les catégories gardent le nom du panneau (`work`, `Perso`, `DMIRE`, `CSS`, `DRI`, `Informatique`, `Work Archives`, `Perso Archives`).

## Procédure de vérification

1. Lire le panneau gauche : `openbot.list_sections` et `openbot.list_channels`.
2. Comparer chaque canal-projet à son dossier sous `projects\`.
3. Signaler chaque écart, avec la correction proposée.
4. Ne rien déplacer, renommer ou supprimer sans l'accord du Second in Command ou de l'utilisateur.
5. Créer seulement les dossiers manquants de la hiérarchie.

## Anciens emplacements

Ces dossiers sont hors de `projects\`. Ils doivent être vides ou archivés avant suppression. Ne rien supprimer sans accord.

- `CSS\`, `DMIRE\`, `DRI\`, `management\` à la racine de `D:\Github\openBot`.
- `archives\` et `.archives\` : hors périmètre de ce document.

## Statut
Hiérarchie répliquée sur le disque : catégories créées, projets à déplacer (`abak`, `Priorisation-actions-SST`, `IP-Cam-IS-Access`) en attente d'accord. Le dossier `Programme de prevention` (sans accent) est à corriger en `Programme de prévention`.

## Historique des décisions
- **2026-11-09** : Codification officielle du processus de réplication de la hiérarchie OpenBot dans `D:\Github\openBot\projects\`.
