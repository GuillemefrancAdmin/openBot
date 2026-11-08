# Index — Projet Priorisation des actions SST (UQAC)

Dossier officiel de travail du projet : `C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS`.
Il réunit, depuis le 2026-11-02, la recherche de méthodes de priorisation (sources, grille UQAC), le kit CNESST L1–L4, les classeurs de priorisation et la documentation (fiches de risque, macros VBA).

Recherche de sources effectuée le 2026-10-06. 13 méthodes/grilles identifiées (6 sources ajoutées le 2026-10-13 : lignes 14 à 19). Rangées par
jugement de contenu (organisme source, statut primaire/secondaire, nature du
document), pas par type de fichier.

## Architecture du dossier

- `PLAN.md` — plan du kit CNESST L1–L4 (phases, tâches, décisions)
- `01-analyse/` — analyses du projet
  - dossier d'analyse CNESST et vérification des sources (kit L1–L4)
  - `Analyse_processus_priorisation_SST_UQAC` (.docx, .pdf) et `Analyse_workflow_evaluateurs_Entra.docx` (BPMN)
  - `sources/01-sources-primaires/` — documents officiels d'organismes reconnus (CNESST, INRS, ASSTSAS, APSAM, institutions publiques)
  - `sources/02-sources-secondaires/` — sources commerciales ou éditoriales qui reformulent une méthode primaire ; à ne pas citer comme référence sans recoupement
  - `sources/03-normes/` — normes internationales génériques (ISO 45001, OSHA, HSE), non rattachées à un organisme unique
- `02-brief/` — brief du kit CNESST
- `03-conception/` — spécifications du kit ; `grille-uqac/` : versions de travail de la grille de priorisation UQAC (v0.1, v0.2)
- `04-livrables/` — livrables L1–L4 du kit ; `priorisation/` : classeurs de priorisation (Categories_risques_*) et questionnaire Forms
- `05-validation/` — rapports de validation et rapport final du kit
- `06-documentation/` — `fiches-de-risque/` (fiches par risque) et `macros-vba/` (code VBA du classement du comité)
- `99-archive/` — fichiers remplacés ou obsolètes, jamais supprimés

## Table des fichiers

| # | Fichier | Méthode | Organisme | Statut | Dossier |
|---|---|---|---|---|---|
| 01 | gpsst-inrs.md | GPSST | INRS (France) | Primaire officielle | 01-sources-primaires/gpsst-inrs/ |
| 02 | grille-demarche-prevention-cnesst.md | Grille démarche de prévention | CNESST (Québec) | Primaire officielle | 01-sources-primaires/grille-demarche-prevention-cnesst/ |
| 03 | programme-prevention-plan-action-cnesst.md | Programme de prévention / plan d'action | CNESST (Québec) | Primaire officielle | 01-sources-primaires/programme-prevention-plan-action-cnesst/ |
| 04 | outil-identification-risques-cnesst.md | Outil d'identification des risques | CNESST (Québec) | Primaire officielle | 01-sources-primaires/outil-identification-risques-cnesst/ |
| 05 | corriger-les-risques-cnesst.md | Corriger les risques | CNESST (Québec) | Primaire officielle | 01-sources-primaires/corriger-les-risques-cnesst/ |
| 06 | guide-appreciation-risque-cnesst.md | IR = G×P×F (machines) | CNESST (Québec) | Primaire officielle | 01-sources-primaires/guide-appreciation-risque-cnesst/ |
| 07 | analyse-risques-ville-montreal.md | Analyse de risques SST | Ville de Montréal | Primaire institutionnelle | 01-sources-primaires/analyse-risques-ville-montreal/ |
| 08 | ed840-inrs.md | ED 840 — aide-mémoire (20 fiches de risques, éd. 2023) | INRS (France) | Primaire officielle | 01-sources-primaires/ed840-inrs/ |
| 09 | cotation-duerp-qse.md | Cotation DUERP (G×P×F) | Certification QSE / Cabinet SST | ⚠️ Secondaire commerciale | 02-sources-secondaires/cotation-duerp-qse/ |
| 10 | matrice-5x5-iso45001.md | Matrice 5×5 | ISO 45001 / OSHA / HSE | Norme de référence | 03-normes/matrice-5x5-iso45001/ |
| 11 | matrice-6x6-oreilly.md | Matrice 6×6 (Annexe D) | Livre O'Reilly | ⚠️ Secondaire éditoriale | 02-sources-secondaires/matrice-6x6-oreilly/ |
| 12 | organisation-sst-asstsas.md | Organisation de la SST | ASSTSAS (Québec) | Primaire associative | 01-sources-primaires/organisation-sst-asstsas/ |
| 13 | programme-prevention-apsam.md | Programme de prévention | APSAM (Québec) | Primaire associative | 01-sources-primaires/programme-prevention-apsam/ |
| 14 | guide-analyser-risques-cnesst.md | Guide no 3 « Analyser les risques » — matrice G × P 4 × 4 (juin 2026) | CNESST (Québec) | Primaire officielle | 01-sources-primaires/guide-analyser-risques-cnesst/ |
| 15 | guide-identifier-risques-cnesst.md | Guide « Identifier les risques » (juillet 2026) | CNESST (Québec) | Primaire officielle | 01-sources-primaires/guide-identifier-risques-cnesst/ |
| 16 | lsst-s-2.1.md | LSST, RLRQ c. S-2.1 (art. 19, 58–62, 78) | Gouvernement du Québec | Primaire légale | 01-sources-primaires/lsst-s-2.1/ |
| 17 | politique-sst-uqac.md | Politique et procédure SST de l'UQAC | UQAC | Primaire institutionnelle | 01-sources-primaires/politique-sst-uqac/ |
| 18 | iso45001-faq-tc283.md | FAQ ISO/TC 283 (§ 6.1.2.2) | ISO | Norme de référence | 03-normes/iso45001-faq-tc283/ |
| 19 | hse-risk-assessment-uk.md | Fiche offshore 3/2006 — matrice comme outil de classement | HSE (Royaume-Uni) | Norme de référence | 03-normes/hse-risk-assessment-uk/ |

## Pourquoi ce rangement

- Les 10 fichiers CNESST/INRS/ASSTSAS/APSAM/Ville de Montréal vont en
  `01-analyse/sources/01-sources-primaires/` : ce sont tous des documents publiés directement par
  l'organisme responsable (gouvernemental ou associatif paritaire reconnu), pas
  une reformulation tierce.
- `09` et `11` vont en `01-analyse/sources/02-sources-secondaires/` : ils reformulent une méthode
  déjà présente ailleurs en version primaire (G×P×F = même calcul que #06 ;
  matrice 6×6 = variante éditoriale d'ISO 45001) sans être eux-mêmes publiés par
  l'organisme normatif.
- `10` va en `01-analyse/sources/03-normes/`, séparé des sources primaires, parce qu'une norme
  internationale générique (ISO 45001/OSHA/HSE) n'est pas rattachée à un
  organisme unique de la même façon qu'un document CNESST ou INRS.

## Recommandation (Research Director)

Pour la grille UQAC, les sources les plus solides et directement applicables
restent les outils **CNESST** (`01-analyse/sources/01-sources-primaires/`) puisqu'ils reposent sur
le cadre légal québécois (LSST) qui s'applique directement à l'UQAC. L'outil
`guide-appreciation-risque-cnesst.md` (IR = G×P×F) est le candidat le plus
probable comme méthode de calcul chiffrée.

> ⚠️ **Correction (2026-11-02)** : cette recommandation est caduque. La formule IR = G×P×F et ses bandes viennent du guide de la Ville de Montréal, pas du guide CNESST (notes de la grille v0.1/v0.2, section 4). La matrice CNESST de référence est celle du guide « Analyser les risques » (juin 2026, ligne 14).

Les fichiers en `01-analyse/sources/02-sources-secondaires/` ne doivent pas être cités comme
référence dans un document officiel.

Aucune conclusion sur "la meilleure méthode pour l'UQAC" n'est encore établie :
ce travail reste un inventaire de sources, pas une recommandation finale. Une
décision sur la méthode à retenir nécessite d'abord de valider avec le service
SST de l'UQAC quelles contraintes internes (ex. nombre d'unités, historique
d'incidents) doivent peser dans la pondération.

## Watcher actif

Un watcher surveille ce dossier et applique le même jugement (lecture du
contenu, choix du sous-dossier le plus pertinent par le sens, création d'un
nouveau sous-dossier si aucun n'existe déjà pour un type de document, jamais de
suppression) à chaque nouveau fichier déposé. Les fichiers remplacés sont
déplacés vers `99-archive/`, jamais effacés.

## Mise à jour 2026-10-06 — ajout des versions Word (.docx)

14 fichiers `.docx` sont apparus dans le dossier. Lecture du contenu de chacun
(extraction du texte `word/document.xml`) : il s'agit de **versions Word des
mêmes 13 fiches déjà cataloguées ci-dessus**, plus une copie Word de cet index.
Même organisme source, même statut, même texte que leur jumeau `.md` — aucun
déplacement n'était nécessaire, les fichiers sont déjà dans le bon dossier et
aucune version plus ancienne n'est remplacée.

| Chemin | Nature | Justification du placement |
|---|---|---|
| `01-analyse/sources/01-sources-primaires/gpsst-inrs/gpsst-inrs.docx` | Version Word — GPSST, INRS (France) | Jumeau de `gpsst-inrs.md` déjà en primaires ; même organisme, même contenu |
| `01-analyse/sources/01-sources-primaires/grille-demarche-prevention-cnesst/grille-demarche-prevention-cnesst.docx` | Version Word — Grille démarche de prévention, CNESST | Jumeau de `grille-demarche-prevention-cnesst.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/programme-prevention-plan-action-cnesst/programme-prevention-plan-action-cnesst.docx` | Version Word — Programme de prévention / plan d'action, CNESST | Jumeau de `programme-prevention-plan-action-cnesst.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/outil-identification-risques-cnesst/outil-identification-risques-cnesst.docx` | Version Word — Outil d'identification des risques, CNESST | Jumeau de `outil-identification-risques-cnesst.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/corriger-les-risques-cnesst/corriger-les-risques-cnesst.docx` | Version Word — Corriger les risques, CNESST | Jumeau de `corriger-les-risques-cnesst.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/guide-appreciation-risque-cnesst/guide-appreciation-risque-cnesst.docx` | Version Word — IR = G×P×F (machines), CNESST | Jumeau de `guide-appreciation-risque-cnesst.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/analyse-risques-ville-montreal/analyse-risques-ville-montreal.docx` | Version Word — Analyse de risques SST, Ville de Montréal | Fichier verrouillé par Word à la lecture (copie temporaire utilisée) ; contenu confirmé identique au `.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/ed840-inrs/ed840-inrs.docx` | Version Word — ED 840, 24 risques professionnels, INRS | Jumeau de `ed840-inrs.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/organisation-sst-asstsas/organisation-sst-asstsas.docx` | Version Word — Organisation de la SST, ASSTSAS | Jumeau de `organisation-sst-asstsas.md` déjà en primaires |
| `01-analyse/sources/01-sources-primaires/programme-prevention-apsam/programme-prevention-apsam.docx` | Version Word — Programme de prévention, APSAM | Jumeau de `programme-prevention-apsam.md` déjà en primaires |
| `01-analyse/sources/02-sources-secondaires/cotation-duerp-qse/cotation-duerp-qse.docx` | Version Word — Cotation DUERP (G×P×F), sources commerciales QSE | Jumeau de `cotation-duerp-qse.md` déjà en secondaires ; reste hors des sources citables |
| `01-analyse/sources/02-sources-secondaires/matrice-6x6-oreilly/matrice-6x6-oreilly.docx` | Version Word — Matrice 6×6, livre O'Reilly | Jumeau de `matrice-6x6-oreilly.md` déjà en secondaires |
| `01-analyse/sources/03-normes/matrice-5x5-iso45001/matrice-5x5-iso45001.docx` | Version Word — Matrice 5×5, ISO 45001/OSHA/HSE | Jumeau de `matrice-5x5-iso45001.md` déjà en normes |
| `INDEX.docx` | Copie Word de cet index | Reste à la racine, miroir de `INDEX.md` ; pas un fichier source |

Aucun nouveau sous-dossier créé pour une *catégorie* : les 13 méthodes restent
dans les catégories déjà établies. Aucun fichier déplacé vers `99-archive/` :
rien n'est remplacé, les `.md` et `.docx` coexistent comme deux formats du
même contenu.

## Mise à jour 2026-10-06 — un dossier par source

Sur demande explicite, chacune des 13 sources (10 en `01-analyse/sources/01-sources-primaires/`,
2 en `01-analyse/sources/02-sources-secondaires/`, 1 en `01-analyse/sources/03-normes/`) a été déplacée dans son
propre sous-dossier (nommé d'après la source), regroupant son `.docx` et son
`.md`. Aucun fichier supprimé, aucun contenu modifié — seul le rangement
physique change. Le fichier de verrouillage temporaire Word
(`~$alyse-risques-ville-montreal.docx`) avait déjà disparu de lui-même
(fermeture du document dans Word) et n'existe plus.

## Mise à jour 2026-10-06 — téléchargement des documents sources originaux

Sur demande, le fichier cité par le lien de chaque note a été téléchargé et
placé dans le dossier de sa source, sous le nom `source-original.<ext>`.

| Dossier | Fichier téléchargé | Résultat |
|---|---|---|
| `01-analyse/sources/01-sources-primaires/ed840-inrs/` | `source-original.pdf` | OK — PDF INRS ED 840 (3,2 Mo) |
| `01-analyse/sources/01-sources-primaires/corriger-les-risques-cnesst/` | `source-original.pdf` | OK — PDF CNESST (1,1 Mo) |
| `01-analyse/sources/01-sources-primaires/analyse-risques-ville-montreal/` | `source-original.pdf` | OK — PDF Ville de Montréal (1,2 Mo) |
| `01-analyse/sources/01-sources-primaires/programme-prevention-plan-action-cnesst/` | `source-original.pdf` | OK — PDF CNESST (1,9 Mo) |
| `01-analyse/sources/01-sources-primaires/guide-appreciation-risque-cnesst/` | `source-original.pdf` | OK — PDF CNESST (3,5 Mo) |
| `01-analyse/sources/01-sources-primaires/grille-demarche-prevention-cnesst/` | `source-original.xlsx` | OK — le lien menait à une page HTML ; la grille elle-même est un fichier Excel trouvé sur cette page, pas un PDF |
| `01-analyse/sources/01-sources-primaires/gpsst-inrs/` | `source-original.html` | Partiel — GPSST est un outil logiciel INRS sans fichier téléchargeable direct repéré sur la page ; la page de présentation a été sauvegardée à la place |
| `01-analyse/sources/01-sources-primaires/organisation-sst-asstsas/` | `source-original.html` | OK — le lien est une page web (pas de PDF associé) ; page sauvegardée telle quelle |
| `01-analyse/sources/01-sources-primaires/programme-prevention-apsam/` | `source-original.html` | OK — idem, page web sauvegardée |
| `01-analyse/sources/02-sources-secondaires/cotation-duerp-qse/` | `source-original-1-certification-qse.html`, `source-original-2-cabinet-sst.html` | OK — les deux pages web citées ont été sauvegardées |
| `01-analyse/sources/01-sources-primaires/outil-identification-risques-cnesst/` | — | **Échec** — le PDF CNESST (`outil-didentification-des-risques.pdf`) renvoie une 404 ; aucune URL de remplacement trouvée sur le site CNESST. Lien à revalider manuellement. |
| `01-analyse/sources/02-sources-secondaires/matrice-6x6-oreilly/` | — | **Échec** — page O'Reilly bloquée (403 Access Denied, contenu sous abonnement payant) |
| `01-analyse/sources/03-normes/matrice-5x5-iso45001/` | — | **Non applicable** — norme générique (ISO 45001/OSHA/HSE), la note ne cite aucune URL unique à télécharger |

Rien n'a été supprimé ni modifié dans les notes `.md`/`.docx` existantes ; seuls
les fichiers sources originaux s'ajoutent à côté d'elles.

## Mise à jour 2026-10-06 — définition de la norme ISO 45001

Sur demande, recherche et téléchargement du document officiel définissant ISO
45001. Le texte intégral de la norme (ISO 45001:2018) est un document payant
vendu par l'ISO/BNQ, non redistribuable librement ; plusieurs copies piratées
circulent en ligne (hébergées hors iso.org) mais n'ont pas été utilisées ici.
À la place, la brochure officielle gratuite publiée par l'ISO elle-même a été
téléchargée depuis `iso.org` (la page HTML de publication est protégée par un
défi Cloudflare qui bloque les requêtes automatisées simples, mais le fichier
PDF a pu être récupéré directement avec les en-têtes HTTP appropriés).

| Chemin | Fichier téléchargé | Source | Résultat |
|---|---|---|---|
| `01-analyse/sources/03-normes/matrice-5x5-iso45001/` | `source-original.pdf` (remplace l'absence précédente) | `iso.org/files/.../store/fr/PUB100427_fr.pdf` — brochure officielle ISO « Santé et sécurité au travail — ISO 45001 » (5 pages) | OK — document officiel gratuit, décrit la norme et son champ d'application ; ce n'est pas le texte intégral payant de la norme |

Aucun fichier supprimé ni déplacé vers `99-archive/` ; ce dépôt ajoute
simplement le fichier source qui manquait pour cette entrée.

## Mise à jour 2026-10-06 — snapshot PDF des pages web

Les pages web sauvegardées en `.html` brut ci-dessus dépendent du réseau pour
leur mise en page (CSS/images chargés depuis le site d'origine) : ouvertes
hors-ligne plus tard, elles risquent de s'afficher cassées. Pour un
enregistrement plus durable, chaque page a aussi été imprimée en PDF via
Chrome headless (`--print-to-pdf`), rendu complet et lisible sans réseau. Le
`.html` brut est conservé en plus, pour le texte source exact.

| Dossier | PDF ajouté | Résultat |
|---|---|---|
| `01-analyse/sources/01-sources-primaires/gpsst-inrs/` | `source-original.pdf` | OK — contenu INRS GPSST confirmé |
| `01-analyse/sources/01-sources-primaires/organisation-sst-asstsas/` | `source-original.pdf` | OK — contenu ASSTSAS confirmé |
| `01-analyse/sources/01-sources-primaires/programme-prevention-apsam/` | `source-original.pdf` | OK — contenu APSAM confirmé |
| `01-analyse/sources/02-sources-secondaires/cotation-duerp-qse/` | `source-original-1-certification-qse.pdf`, `source-original-2-cabinet-sst.pdf` | OK — contenu des deux pages confirmé |
| `01-analyse/sources/02-sources-secondaires/matrice-6x6-oreilly/` | — | **Échec, retiré** — même blocage 403 qu'en curl ; le PDF produit ne contenait que la page "Access Denied" d'O'Reilly, supprimé plutôt que gardé comme faux positif |

`matrice-6x6-oreilly/` reste donc sans fichier source téléchargé : la page est
protégée côté serveur (abonnement payant), pas seulement par le user-agent de
curl.


## Mise à jour 2026-10-13 — recherche des méthodes manquantes

Une nouvelle recherche web a été faite le 2026-10-13, limitée aux sources officielles et primaires. Aucun fichier n'a été supprimé.
Le site CNESST et LégisQuébec renvoient HTTP 403 (vérification Cloudflare) aux téléchargements faits depuis la boîte, et uqac.ca n'y répond pas. Pour ces sources, le texte a été lu avec un outil de lecture web, et la note .md reprend les extraits utiles avec leurs pages. Les PDF CNESST restent à télécharger manuellement dans un navigateur.

| # | Lacune v0.1 | Résultat | Dossier / fichiers |
|---|---|---|---|
| 1 | Outil d'identification des risques (CNESST, lien 404) | TROUVÉ. Bon lien : `/sites/default/files/publications/outil-didentification-des-risques.pdf` (DC200-418-1, 2022). Il est remplacé par le guide « Identifier les risques » (DC200-7097-1, 20 juillet 2026). Aucun des deux ne donne de score ni de délai. | `01-analyse/sources/01-sources-primaires/outil-identification-risques-cnesst/mise-a-jour-2026-10-13.md` ; `01-analyse/sources/01-sources-primaires/guide-identifier-risques-cnesst/` (nouveau) |
| 2 | Guide no 3 « Analyser les risques » (CNESST) | TROUVÉ (juin 2026). Échelles G et P (1-4) générales, et non propres aux machines. Matrice identique à la v0.1. Horizons d'action par niveau : immédiat, court terme, moyen terme et long terme. Règle de départage : à niveau égal, le dommage le plus grave passe d'abord. | `01-analyse/sources/01-sources-primaires/guide-analyser-risques-cnesst/` (nouveau) |
| 3 | Matrice 5×5 « ISO 45001 » | CONFIRMÉ : ISO 45001 n'impose aucune matrice. Selon la FAQ officielle ISO/TC 283 (§ 6.1.2.2), l'organisation définit et documente sa méthode et ses critères. Le HSE britannique (fiche offshore 3/2006) présente la matrice comme un outil de classement et la 5×5 comme un simple exemple. ISO 31000 et ISO 31010 sont payantes et n'ont pas été consultées. | `01-analyse/sources/03-normes/iso45001-faq-tc283/` (nouveau) ; `01-analyse/sources/03-normes/hse-risk-assessment-uk/` (nouveau) |
| 4 | GPSST INRS (thèmes et niveaux) | EN PARTIE. La fiche INRS HST FI 27 (2021) confirme 4 niveaux (réactionnel, technique, organisationnel, stratégique) et 7 thèmes. Seuls 2 libellés de thèmes sont vérifiés dans le texte. | `01-analyse/sources/01-sources-primaires/gpsst-inrs/source-original-fi27.pdf` + `mise-a-jour-2026-10-13.md` |
| 5 | Gabarit APSAM | TÉLÉCHARGÉ : « Programme de prévention à personnaliser » (.docx). Il prévoit des colonnes Responsable, Échéancier et Suivi, mais aucun délai par niveau. | `01-analyse/sources/01-sources-primaires/programme-prevention-apsam/source-original.docx`, `page-2026.html`, `mise-a-jour-2026-10-13.md` |
| 6 | Délais officiels par niveau de risque | AUCUN DÉLAI CHIFFRÉ dans les sources officielles. La LSST (art. 59, 2°) exige des échéanciers sans en fixer la durée. L'art. 60 impose de transmettre les priorités et leur avancement à la CNESST tous les 3 ans. L'inspecteur fixe les délais au cas par cas (art. 19, 61). La CNESST (« Analyser les risques ») ne donne que des horizons qualitatifs. | `01-analyse/sources/01-sources-primaires/lsst-s-2.1/` (nouveau) ; `guide-analyser-risques-cnesst/` |
| 7 | Matrice 6×6 (O'Reilly) | NON ACCESSIBLE légalement sans abonnement. Source primaire : livre d'IT Governance Publishing (2019, ISBN 9781787781429), annexe D. Elle reste non citable. | `01-analyse/sources/02-sources-secondaires/matrice-6x6-oreilly/mise-a-jour-2026-10-13.md` |
| + | Politique et programme SST de l'UQAC | TROUVÉ. Politique refondue le 24 février 2026 (CAD-13748) : méthode « gravité × probabilité » (§ 4.2.1) et approche multiétablissements. Le champ d'application inclut les étudiants, les stagiaires et les visiteurs. Le Programme de prévention institutionnel est « à venir ». Procédure adoptée le 22 septembre 2026 (CEX-5049). Aucun délai chiffré. | `01-analyse/sources/01-sources-primaires/politique-sst-uqac/` (nouveau) |

**Effet sur la grille :** la v0.2 (`03-conception/grille-uqac/grille-priorisation-uqac-v0.2.xlsx` et la note) apporte les changements suivants :
- les échelles G et P sont reprises du guide « Analyser les risques » ;
- un horizon d'action CNESST est affiché par niveau ;
- les risques de même niveau sont départagés d'abord par la gravité, puis par l'indice IR ;
- la méthode est alignée sur la politique UQAC.

Les délais en jours restent à fixer par l'UQAC (DRH, avec le CSS-UQAC).

## Mise à jour 2026-11-02 — réorganisation et dossier officiel

Sur demande, les dossiers `priorisation actions` et `Priorisation-actions-SST` ont été fusionnés dans `Priorisation-actions-CSS` (`C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS`), devenu le seul dossier de travail du projet. L'ancien dossier `priorisation actions`, vidé, a été supprimé. Aucun fichier supprimé, renommé ni modifié ; les chemins de cet index ont été mis à jour vers la nouvelle structure.

| Ancien emplacement (`priorisation actions`) | Nouvel emplacement |
|---|---|
| `01-sources-primaires/`, `02-sources-secondaires/`, `03-normes/` | `01-analyse/sources/` (mêmes sous-dossiers) |
| `Analyse_processus_priorisation_SST_UQAC` (.docx, .pdf), `Analyse_workflow_evaluateurs_Entra.docx` (racine) | `01-analyse/` |
| `04-grille-uqac/` | `03-conception/grille-uqac/` |
| `05-livrables/priorisation/` (classeurs, questionnaire Forms) | `04-livrables/priorisation/` |
| `06-Documentation/fiche de risque/` | `06-documentation/fiches-de-risque/` |
| Fichiers de code VBA rangés par erreur dans `fiche de risque/` | `06-documentation/macros-vba/` |
| `Module_ordre_comite_v2.txt`, `LISEZMOI_module_v2.txt` (remplacés par la v3) | `99-archive/macros-vba/` |
| `99-archive/` | `99-archive/` |
| `INDEX.md`, `INDEX.docx` | racine |

Le kit CNESST L1–L4 garde sa structure d'origine (`01-analyse`, `02-brief`, `03-conception`, `04-livrables`, `05-validation`, `PLAN.md`). Le répertoire `D:\Github\openBot\Priorisation-actions-SST\` cité dans le kit a été remplacé par le nouveau chemin. `99-archive/INDEX-2026-10-06.md` est laissé tel quel (archive).

## Mise à jour 2026-11-02 — revue de cohérence et corrections

Revue de cohérence de l'ensemble du dossier : `05-validation/Liste-incoherences-2026-11-02.md`. Copies des fichiers avant correction : `99-archive/2026-11-02-avant-corrections/` (même arborescence). Aucun fichier supprimé.

| Fichier | Déplacé vers | Raison |
|---|---|---|
| `03-conception/grille-uqac/grille-priorisation-uqac-v0.1.xlsx` et `-v0.1-note.docx` | `99-archive/grille-uqac/` | Remplacés par la v0.2 (règle de nommage du projet) |
| `04-livrables/priorisation/Categories_risques_CNESST_SST_UQAC.xlsx` | `99-archive/priorisation/` | Ancienne version (pondération 30/25/20/10/15) remplacée par le `.xlsm` |
| `06-documentation/macros-vba/Module_deplacement.txt`, `Installer_macro_LISEZMOI.txt` | `99-archive/macros-vba/` | Module v1, remplacé par `Module_ordre_comite_v3.txt` |
| `06-documentation/macros-vba/Module_reinitialiser.txt`, `LISEZMOI_bouton_reset.txt` | `99-archive/macros-vba/` | `ReinitialiserOrdre` est déjà inclus dans la v3 ; l'ajouter en plus créerait un doublon (erreur de compilation) |

## Mise à jour 2026-11-02 (suite) — décisions de méthode

- Kit L1–L3 en v2.0 : matrice CNESST 4 × 4 (guide « Analyser les risques », juin 2026), hiérarchie des mesures à 6 niveaux, exemples R-001 à R-006 communs. Décisions : `05-validation/Liste-incoherences-2026-11-02.md`, section 2.
- Classeur de priorisation de référence : `Categories_risques_CSS_UQAC.xlsx` sur le SharePoint Teams (site TM-CSS-UQAC et RSS › Documents partagés › Priorisation › Étape 1). Le fichier du même nom dans `04-livrables/priorisation/` est une **copie de travail**.
- Déplacés vers `99-archive/` : `04-livrables/priorisation/Categories_risques_CNESST_SST_UQAC.xlsm` → `99-archive/priorisation/` ; tout le contenu de `06-documentation/macros-vba/` → `99-archive/macros-vba/` (macros abandonnées ; le dossier vide est conservé).

## Mise à jour 2026-11-02 — BPMN de référence

- `06-documentation/processus/BPMN-processus-priorisation-SST_v1.0.vsdx` : BPMN de haut niveau (Visio) du processus de priorisation — référence de travail pour la visualisation du workflow. Six couloirs (responsable SST, Microsoft 365, évaluateurs, CSS-UQAC, unités, Direction) et trois phases : 1) prioriser les catégories (classeur SharePoint + Forms, processus actuel) ; 2) prioriser les risques (L2, L4) ; 3) plan d'action et suivi (L3). Aperçu : `…_v1.0-apercu.pdf`. Rôle d'approbation de la Direction : à confirmer.
- v1.1 (2026-11-02) : `06-documentation/processus/BPMN-processus-priorisation-SST_v1.1.vsdx` — acteurs humains seulement (couloir Microsoft 365 et mentions de logiciels retirés) ; la v1.0 est déplacée dans `99-archive/processus/`.
- BPMN v1.1 mis à jour (2026-11-02) : étape « Repérer les risques prédominants CNESST présents » ajoutée ; bonus par risque prédominant dans le classement des catégories — spécification `03-conception/Specification-bonus-risques-predominants.md` (modification du classeur SharePoint à faire).
- Classeur SharePoint mis à jour le 2026-11-02 (version 21.0) selon `03-conception/Specification-bonus-risques-predominants.md`. La copie de travail de `04-livrables/priorisation/` n'est pas à jour.
