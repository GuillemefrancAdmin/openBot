# Processus d'organisation des répertoires et des projets

Statut : en vigueur pour l'équipe de management. Version 1, 2026-11-09.

## 1. Classement des projets dans `projects\`

- La structure de `D:\Github\openBot\projects\` reproduit exactement le panneau de gauche d'OpenBot, section « Projets ».
- Un projet = un canal = un dossier. Le dossier porte le nom du canal, sans tirets ajoutés (exemple : canal « Programme de prévention » → dossier `Programme de prévention`).
- Les catégories (ex. `work`, `Perso`) et sous-catégories (ex. `CSS`, `DMIRE`, `Informatique`) sont des dossiers de regroupement. Elles ne contiennent pas de fichiers de projet.
- Les catégories vides restent en place pour garder la correspondance (ex. `work\DRI`, `Perso\Perso Archives`).
- Les projets clos vont dans `archives\` sous forme de zip. Un zip n'est jamais supprimé.
- Un changement de section dans le panneau doit se répercuter dans `projects\`, et inversement.

Arborescence de référence (état au 2026-11-09) :

```
projects\
├── management-team\          (racine « Projets »)
├── work\
│   ├── CSS\
│   ├── DMIRE\
│   ├── DRI\                  (vide)
│   └── Work Archives\        (vide)
└── Perso\
    ├── Informatique\
    └── Perso Archives\       (vide)
```

## 2. Dossiers sous chaque projet

Chaque projet suit le même gabarit de phases :

- `PLAN.md` à la racine du projet, seul fichier autorisé à la racine.
- `01-ideation`
- `02-opportunite`
- `03-dossier-affaires`
- `04-cadrage`
- `05-planification`
- `06-execution`
- `07-cloture`
- `08-fournisseurs` et `09-reference` : à confirmer par l'équipe avant usage systématique.
- `99-archive`

Règles :
- Un document va dans le dossier de la phase à laquelle il correspond.
- Une seule convention de nommage : tirets, pas d'underscore, pas de doublon.
- Un dossier ne se crée pas en double (ex. `03-conception` et `03_conception`).

## 3. Règles de changement

- Aucun dossier de projet n'est déplacé, renommé ou supprimé sans accord explicite du propriétaire (Team Lead ou SiC).
- Un écart entre le panneau et le disque est signalé avec une proposition, jamais corrigé seul.
- Avant toute proposition, on vérifie le panneau de gauche (`openbot.list_sections` et `openbot.list_channels`).

## 4. Points encore ouverts

- Gabarit définitif des phases (en particulier 08 et 09).
- Sous-dossiers du projet `Programme de prévention` (ils mélangent tirets et underscores).
- Sort des anciens dossiers hors `projects\` (`CSS\`, `DMIRE\`, `DRI\`, `management\`), tous vides ou à archiver.
- Vérification des liens vers les anciens chemins dans les documents.
