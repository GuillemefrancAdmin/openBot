# Liste des incohérences du dossier — revue de cohérence (tâche 4.3)

**Projet :** Priorisation des actions SST (CSS-UQAC)
**Dossier :** `C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS\`
**Date :** 2 novembre 2026
**Demandé par :** François Guillemette
**Portée :** fichiers de pilotage (PLAN, INDEX, brief), analyse et complément, spécifications, livrables L1–L4, grille UQAC v0.1/v0.2, classeurs de priorisation, questionnaire Forms, notes de sources, macros VBA, analyses UQAC. Les 43 fiches de risque ont été vérifiées sur leur nom seulement (contenu non relu).
**Copies avant correction :** `99-archive\2026-11-02-avant-corrections\` (même arborescence). Aucun fichier supprimé.

Légende du statut : **Corrigé** = correction mécanique appliquée le 2026-11-02 · **À décider** = décision de fond requise (comité SST / François) · **Décidé** = décision de François appliquée · **Signalé** = constat sans correction possible ou sans objet.

---

## 1. Constats et statut

### A. Statut annoncé vs fichiers (critique)

| # | Constat | Statut |
|---|---|---|
| 1 | `Rapport-final.md` affirmait que les écarts de validation étaient traités, alors que L4 .docx (libellé cible n° 2 + [À VÉRIFIER TÂCHE 1.1]), L2 .xlsx (jamais mis en v1.1, ancien libellé + 4 marques) et L3 .docx (2 marques) n'avaient pas été corrigés. | **Corrigé** (L2, L3 .docx, L4 .md/.docx mis à jour). Le rapport final n'a pas été réécrit : la tâche 4.3 du PLAN documente l'écart. |
| 2 | `Rapport-validation.md` déclarait L2 conforme sans avoir ouvert le classeur (« vérifié par la spécification »). | **Signalé** (rapport historique conservé tel quel, hors chemin) |
| 3 | Après la tâche 2.3 (specs v1.1), les livrables L2–L4 sont restés en v1.0 ; PLAN 3.1/3.3/3.4 disent encore « à confirmer en 2.3 ». | **Corrigé** pour les livrables ; texte historique du PLAN conservé, tâche 4.3 ajoutée |
| 4 | Méthodes de cotation contradictoires : kit = G/P 1–5, score /25, classes P1–P3, et affirmation « la CNESST ne fixe pas d'échelles chiffrées » ; guide CNESST « Analyser les risques » (juin 2026, source n° 4 du kit) = G/P 1–4, matrice 4×4, 4 niveaux (repris dans la grille v0.2) ; Analyse du processus UQAC = 1–4, /16, Élevé/Moyen/Faible. | **Décidé (1B) et appliqué** : matrice CNESST 4 × 4 dans L1, L2, L3 (v2.0) et en tête des specs (révision v1.2) |
| 5 | Délais du kit (P1 ≤ 7 jours, P2 30–90 jours) présentés comme issus du dossier d'analyse, sans source primaire ni mention « à calibrer » ; aucune source officielle ne fixe de délai (LSST, CNESST, UQAC) et les jalons 30/90 jours viennent de Cabinet SST (source secondaire non citable, note v0.2). | **Décidé (2B) et appliqué** : horizons CNESST + délais en jours vides à fixer avec le comité SST (L2, bloc D) |

### B. Pilotage, chemins et dates

| # | Constat | Statut |
|---|---|---|
| 6 | Chemin `...\Priorisation-actions-SST\` dans le brief, les 2 specs, L1 (.md/.docx), les 2 rapports ; INDEX disait « fusionnés dans `Priorisation-actions-SST` ». | **Corrigé** → `...\Priorisation-actions-CSS\` |
| 7 | PLAN.md : tâche 4.2 « en cours » (statut global, rôles) vs « fait » (tableau) ; version 1.5 non incrémentée. | **Corrigé** (v1.6, 4.2 faite, tâche 4.3 ajoutée) |
| 8 | PLAN.md date le dépôt de la tâche 1.1 au 2026-11-01 ; le fichier date du 2026-10-31 12:51Z. | **Signalé** (journal historique) |
| 9 | Exécutant de la tâche 1.1 : « Second in Command » (complément) vs Researcher (PLAN). | **Signalé** |
| 10 | Specs datées « 31 octobre 2026 (v1.1) » ; validation et PLAN situent la v1.1 au 1er novembre. | **Signalé** |

### C. Cohérence entre livrables L1–L4

| # | Constat | Statut |
|---|---|---|
| 11 | Identifiants d'exemples inversés : R-001 = chute > 3 m (L1) vs silice (L2, L3 .docx) ; R-002 = bruit (L1) vs chute > 3 m (L2). | **Décidé (3A) et appliqué** : exemples R-001 à R-006 communs à L1, L2, L3 |
| 12 | L3 .docx vs L3 .xlsx : A-002 vise R-001 (silice) dans le .docx et R-003 dans le .xlsx ; action silice absente du .xlsx ; mesures et hiérarchie de R-003 différentes. | **Corrigé** : L3 .docx et .xlsx portent les mêmes actions A-001 à A-004 |
| 13 | L1, exemple R-002 (bruit) : « P2 (ou P1 si risque prédominant) » — un risque prédominant donne au minimum P2, et le bruit est déjà prédominant. | **Corrigé** (exemple refait ; le prédominant sert au départage) |
| 14 | Seuil P1 : « ≥ 12–15 » dans les textes vs 15 dans la formule L2 (un score de 12 est classé P2). | **Sans objet** : plus de seuil avec la matrice 4 × 4 |
| 15 | L2, R-004 (posture à l'écran = ergonomique, donc prédominant) marqué « Non » → classé P3 contre la règle. | **Corrigé** : R-004 marqué « risques ergonomiques » (niveau Modéré) |
| 16 | Libellés des 10 cibles abrégés dans L1 .docx, L2, L4, specs ; coquille « action immédiat requise » (L4 .md). | **Corrigé** (libellés officiels de la tâche 1.1 partout) |
| 17 | L4 .md et .docx divergents (cible 2, marque, version). | **Corrigé** (les deux en v1.1) |
| 18 | Hiérarchie des mesures : 5 niveaux (kit) vs 6 niveaux (grille v0.2, Analyse UQAC, CNESST « Corriger les risques » 2026). | **Décidé (4A) et appliqué** : 6 niveaux dans L1, L2, L3 |
| 19 | « ≥ 10 travailleurs → représentant SST » (kit) ; la note LSST du dossier ne mentionne que le seuil de 20. **[À VÉRIFIER]** : sous le régime modernisé, comité et représentant à partir de 20 travailleurs, agent de liaison en dessous. | **Vérifié et corrigé (5A)** : CNESST, *Mécanismes de participation* (consultée le 2026-11-02) — comité SST ≥ 20 travailleurs (représentant désigné s'il y a un comité), agent de liaison ≤ 19. Corrigé dans L1, L2, L3, specs, dossier d'analyse, PLAN |
| 20 | « Priority 3 » (anglais) dans le dossier d'analyse .md. | **Corrigé** |

### D. Sources et INDEX

| # | Constat | Statut |
|---|---|---|
| 21 | Note `guide-appreciation-risque-cnesst.md` : IR = G×P×F et bandes 5–125 attribuées à la CNESST (elles viennent de la Ville de Montréal) ; recommandation d'INDEX fondée dessus. | **Corrigé** (avertissement ajouté dans la note et dans INDEX) |
| 22 | INDEX : « 14 méthodes » vs 13 ; « 12 sources » vs 13 ; ED 840 « 24 risques » vs 20 fiches. | **Corrigé** |
| 23 | Table des fichiers d'INDEX sans les 6 sources du 2026-10-13. | **Corrigé** (lignes 14 à 19) |
| 24 | Note `matrice-6x6-oreilly/mise-a-jour-2026-10-13.md` en anglais. | **Corrigé** (traduite) |
| 25 | Grille v0.2, feuillet « Références » : chemins `cnesst-src.zip` / `/workspace/cnesst/src/` ; note v0.2 renvoie à « 05-livrables ». | **Signalé** (à corriger dans la prochaine version de la grille) |

### E. Classeurs, VBA, fiches

| # | Constat | Statut |
|---|---|---|
| 26 | Trois classeurs pour la même démarche ; l'ancien `.xlsx` utilise une autre pondération (30/25/20/10 + TZ 15 %) que le `.xlsm` (35/30/25/10 points + bonus 10/TZ). `Categories_risques_CSS_UQAC.xlsx` est identique au `.xlsm` sans macros. | **Décidé** : la référence est `Categories_risques_CSS_UQAC.xlsx` sur le SharePoint Teams (TM-CSS-UQAC et RSS › Priorisation › Étape 1) ; la copie du dossier de projet est une copie de travail ; ancien `.xlsx` et `.xlsm` archivés. Pondération 35/30/25/10 + bonus TZ conservée (6A, choix assumé) |
| 27 | `.xlsm` / `CSS_UQAC.xlsx` : source TZ en anglais (« Catégories prioritaires ») ; cible 2 « Chutes à partir d'une échelle » ; texte corrompu en cible 10 (« baca laurea en pleine air »). | **Corrigé le 2026-11-02** dans le classeur SharePoint (version 21.0) : libellé « Chutes de hauteur à partir d'une échelle » et « activités de plein air » à la cible n° 10. Source TZ en anglais : non modifiée (lien d'information). |
| 28 | Fiche « Éval. 1 » pré-remplie (notes « proposition à valider ») alors que le mode d'emploi exige des évaluations indépendantes ; critère « Réputation » contraire à l'écart n° 2 de l'Analyse du processus UQAC. | **Réglé** : fiche « Éval. 1 » retirée de la version SharePoint (vérifié le 2026-11-02, remplacée par un « Modèle de fiche » vierge) ; « Réputation » conservée (choix 6A) |
| 29 | Analyse du workflow Entra : feuille « 3. Évaluateurs », `tblEvaluateurs`, compteur « 0 sur 3 », plage B8:B2000 — absents des classeurs locaux (5 fiches, 4 réponses max). Version SharePoint et copie locale divergentes. | **Réglé** : la version SharePoint contient bien « 3. Évaluateurs » ; c'est la version de référence |
| 30 | Macros : classeur cible `Classement_strict_43_risques_SST_UQAC_v8` et feuille « Ordre du comité » absents du dossier ; module v1 non archivé ; `Module_reinitialiser` en doublon avec la v3. | **Décidé (6c-B) et appliqué** : macros abandonnées, tout le dossier `macros-vba` déplacé dans `99-archive\macros-vba\` |
| 31 | Noms de fiches hors modèle : suffixe `_V0`, `ASP 20261001` sans tiret bas, `Fiche risques psychosociaux_…`, `Risque à la sécurité_Gestion des Sous-Traitants…`. | **Signalé** (renommage non fait : fichiers d'un tiers « VP ») |

---

## 2. Décisions prises le 2 novembre 2026 (François)

| # | Question | Décision |
|---|---|---|
| 1 | Échelle de cotation | **B** — matrice CNESST 4 × 4 (G et P de 1 à 4 ; Très élevé, Élevé, Modéré, Faible) |
| 2 | Délais par niveau | **B** — horizons CNESST + délais en jours vides, à fixer avec le comité SST |
| 3 | Exemples fictifs | **A** — situations de L2, recotées et complétées (R-001 à R-006), communes à L1, L2, L3 |
| — | Seuil P1 | Sans objet (matrice fixe) |
| 4 | Hiérarchie des mesures | **A** — 6 niveaux CNESST |
| 5 | Seuils représentant / comité | **A** (vérifier) avec **B** en repli — vérifié : comité ≥ 20, agent de liaison ≤ 19 |
| 6 | Classeur de priorisation | Référence = `Categories_risques_CSS_UQAC.xlsx` sur SharePoint ; copie locale = copie de travail ; 6a **A** (pondération conservée), complété le 2026-11-02 par un **bonus par risque prédominant présent** (option B ; 5 points proposés, à valider ; spécification `03-conception\Specification-bonus-risques-predominants.md`) ; 6b réglé (fiche retirée) ; 6c **B** (macros archivées) |

Corrigé le 2026-11-02 dans le classeur SharePoint (version 21.0) : libellé de la cible n° 2 et texte corrompu de la cible n° 10. Reste à faire par François : fixer avec le comité SST les délais en jours (L2, feuille 0-Parametres, bloc D) ; confirmer les pages du guide CNESST « Analyser les risques » dans le PDF.

## 3. Fichiers modifiés ou déplacés le 2026-11-02

**Seconde passe (application des décisions) :** L1 .md/.docx v2.0 (réécrit), L2 .xlsx v2.0 (reconstruit), L3 .xlsx v2.0 (reconstruit), L3 .docx v2.0, L4 (« sans cotation »), specs (révision v1.2 en tête), dossier d'analyse (note + mécanismes), PLAN ; archivés : `Categories_risques_CNESST_SST_UQAC.xlsm` et tout `06-documentation\macros-vba\` (dossier resté vide).

**Première passe :**

- Modifiés : `PLAN.md` (v1.6), `INDEX.md` + `INDEX.docx` (régénéré), brief, 2 specs, dossier d'analyse .md, L1 .md/.docx (v1.1), L2 .xlsx, L3 .docx (v1.1), L4 .md/.docx (v1.1), `Rapport-validation.md` et `Rapport-final.md` (chemin seulement), notes `guide-appreciation-risque-cnesst.md` et `matrice-6x6-oreilly/mise-a-jour-2026-10-13.md`.
- Non modifiés : L3 .xlsx, classeurs de priorisation, grille v0.2, fiches de risque, macros v3.
- Déplacés vers `99-archive\` : grille v0.1 (.xlsx + note), `Categories_risques_CNESST_SST_UQAC.xlsx`, `Module_deplacement.txt`, `Installer_macro_LISEZMOI.txt`, `Module_reinitialiser.txt`, `LISEZMOI_bouton_reset.txt`.
