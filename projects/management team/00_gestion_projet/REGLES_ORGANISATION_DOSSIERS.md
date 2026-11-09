# Règles d'organisation des dossiers projets

Statut : en vigueur pour le management team. Version 1, 2026-11-09.
Ce document est la seule règle de classement des dossiers. Il remplace les autres notes de processus sur le même sujet, qui restent à consolider.

## 1. Source de vérité

- Le panneau gauche d'OpenBot, section « Projets », est la référence.
- Le dossier `D:\Github\openBot\projects\` reproduit ce panneau à l'identique.
- Un projet = un canal = un dossier. Le nom du dossier reprend le nom du canal, sans tirets ajoutés.

## 2. Catégories

- Les catégories (`work`, `Perso`) et sous-catégories (`DMIRE`, `CSS`, `DRI`, `Informatique`, `Work Archives`, `Perso Archives`) sont des dossiers de regroupement.
- Une catégorie ne contient jamais de fichier de projet.
- Les catégories vides restent en place, pour garder la correspondance avec le panneau.

## 3. Gabarit d'un projet

Sous chaque projet :
- `PLAN.md` : seul fichier autorisé à la racine du projet.
- `00_gestion_projet` : charte, plan de projet, registres, réunions, décisions, communications.
- `01_ideation` : idées, notes de départ, fiche d'idée.
- `02_opportunite` : analyse d'opportunité, faisabilité, proposition de valeur.
- `03_dossier_affaires` : dossier d'affaires, budget, contrats, licences, validations.
- `04_cadrage` : périmètre, besoins, contraintes, hiérarchie, rôles.
- `05_planification` : échéancier, ressources, risques, communication.
- `06_execution` : livrables en cours, rapports, journaux, brouillons.
- `07_cloture` : bilan, réception, fermeture.
- `08_fournisseurs` : correspondance et propositions des fournisseurs.
- `09_reference` : guides, processus, normes, modèles, documents de référence.
- `99_archive` : versions remplacées, copies, fichiers de test. Rien n'y est supprimé.

## 4. Nommage

- Dossiers numérotés : underscores uniquement (`02_opportunite`, pas `02-opportunite`).
- Pas d'espace ni de tiret dans les noms de sous-dossiers de phase.
- Pas de doublon : un même dossier n'existe pas en deux nomenclatures.
- Le nom d'un projet reste celui du canal, avec ses accents (ex. `Programme de prévention`).

## 5. Classement des documents

- Un document va dans le dossier de la phase à laquelle il correspond.
- En cas de doute, on le place dans `06_execution` et on le signale.
- Un doublon exact va dans `99_archive` ; on garde un seul exemplaire actif.

## 6. Règles de changement

- Créer un dossier manquant du gabarit : libre.
- Déplacer, renommer ou supprimer un dossier ou un fichier existant : seulement après accord explicite de l'utilisateur.
- Ne rien effacer. Les dossiers vides sont conservés.
- Les archives zip ne sont jamais supprimées.
- Un projet clos va dans `D:\Github\openBot\archives\` sous forme de zip, après confirmation du team lead ou de l'utilisateur.

## 7. Vérification

1. Lire le panneau gauche : `openbot.list_sections` et `openbot.list_channels`.
2. Comparer chaque projet à son dossier sous `projects\`.
3. Vérifier la racine de chaque projet (seul `PLAN.md`) et les sous-dossiers (gabarit et nommage).
4. Signaler chaque écart avec la correction proposée. Ne rien corriger sans accord.

## 8. Écarts ouverts (à décider)

Aucun.

### Écarts fermés (2026-11-09)

- Sous-dossiers thématiques sous une phase : conformes (§3, §5), contenu dans la bonne phase. `abak` : `00_gestion_projet\07_approbations` (sous-numérotation interne de `00_gestion_projet`, citée dans `PLAN.md` et `INDEX.md`), `04_cadrage\collecte_besoins`, `08_fournisseurs\Hopem_ABAK`, `99_archive\Claude_outputs`. `Programme de prévention` : `06_execution\ANNEXES_DU_PROGRAMME`, `06_execution\FICHES_DE_RISQUES` (livrables en cours, V0).
- `Programme de prévention\.github` : retiré de la racine et supprimé sur décision de l'utilisateur (2026-11-09) ; la copie plus ancienne de `09_reference` aussi.
- `Programme de prévention` : gabarit en place ; anciens sous-dossiers (`01_analyse` à `06_documentation`) supprimés le 2026-11-09 (corbeille) ; l'utilisateur a choisi de ne pas les restaurer.
- `management team` : dossier renommé comme le canal ; `PLAN.md` à la racine ; `README.md` dans `00_gestion_projet` ; documents de processus en double dans `99_archive`.
- `IP-Cam-IS-Access` : dossiers en underscores ; anciens dossiers vides à tirets dans `99_archive`.
- `Priorisation-actions-SST` : deux brouillons en double exact déplacés dans `99_archive`.
- `Perso\Perso Archives` : dossier recréé vide.
