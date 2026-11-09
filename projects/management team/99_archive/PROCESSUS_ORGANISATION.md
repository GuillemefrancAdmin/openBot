# Processus d'Organisation des Répertoires et des Projets OpenBot

Ce document définit les règles de structuration de l'arborescence des projets au sein de l'écosystème OpenBot.

## 1. Principe de Cohérence avec l'Interface
L'arborescence du répertoire `D:\Github\openBot\projects\` doit être un miroir exact de la hiérarchie visible dans le panneau latéral (sidebar) de l'application OpenBot.

- **Structure :** Section $\rightarrow$ Sous-section $\rightarrow$ Canal.
- **Correspondance :** Un projet est défini par son canal de communication. **Un canal = Un projet = Un dossier.**

## 2. Règles de Nommage
- Les dossiers de projet doivent reprendre le nom du canal correspondant, sans ajouter de tirets supplémentaires.
- Les noms de dossiers suivent la convention de nommage des canaux (respect des espaces, accents ou tirets selon la configuration du canal).

## 3. Catégorisation
Les dossiers de premier niveau sous `projects\` (autres que les projets directs comme `management-team`) servent de catégories de regroupement :
- `work` : Regroupe les projets de travail (ex: `work\CSS`, `work\DMIRE`).
- `Perso` : Regroupe les projets personnels (ex: `Perso\Informatique`).
- Ces catégories ne contiennent pas de fichiers de projet directement ; elles servent uniquement de conteneurs pour les sous-catégories et les projets.

## 4. Cycle de Vie et Archivage
- **Projets Actifs :** Situés dans leur catégorie respective sous `projects\`.
- **Projets Clos :** Lorsqu'un projet est officiellement clôturé, son dossier est compressé en format `.zip` et déplacé dans le répertoire `archives\` à la racine de `openBot`.
- **Règle d'or :** Les fichiers `.zip` dans `archives\` ne sont jamais supprimés.

## 5. Protocole de Vérification (Agent)
Avant toute opération de déplacement, de renommage ou de création de structure :
1. **Audit de la Sidebar :** Utiliser les outils `openbot.list_sections` et `openbot.list_channels` pour obtenir la source de vérité.
2. **Comparaison :** Identifier les écarts entre l'arborescence réelle sur le disque et la hiérarchie de l'interface.
3. **Proposition :** Signaler les écarts et proposer les corrections avant toute action destructive ou de mouvement de fichiers.
