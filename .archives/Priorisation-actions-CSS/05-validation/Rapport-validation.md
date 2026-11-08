# Rapport de validation — Kit de priorisation SST (livrables L1–L4)

**Projet :** Priorisation-actions-SST
**Répertoire projet :** `C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS\`
**Établi par :** Team lead — Priorisation-actions-SST
**Date :** 1er novembre 2026
**Version :** 1.0
**Tâche associée :** 4.1 — Contrôle qualité L1–L4
**Livrable contrôlé :** tâches 1.1 → 3.4 (complément, specs v1.0/v1.1, livrables L1–L4)
**Sources des critères :** brief SiC (2026-10-31) §1–6 ; complément tâche 1.1 (31-10-2026) ; spécifications tâches 2.1/2.2 (v1.0, affinées v1.1 le 01-11-2026)

---

## 1. Objet

Réaliser le contrôle qualité des livrables L1–L4 avant le rapport final (tâche 4.2) : conformité au brief et à la démarche CNESST, qualité linguistique (français québécois), sources citées, information non vérifiée marquée, cohérence entre les livrables.

## 2. Méthodologie

Revue documentaire des livrables déposés dans `04-livrables\` (L1 guide, L2 grille, L3 modèle, L4 checklist) et des spécifications de conception correspondantes, contre les critères de la tâche 4.1 et du brief. Cohérence inter-livrables vérifiée par recoupement des seuils, des classes de priorité, des cibles de tolérance zéro et des sources.

## 3. Résultats par livrable

### 3.1 L1 — Guide de priorisation des actions SST (`04-livrables\L1-Guide-priorisation-SST.md` + `.docx`)

| Critère | Résultat |
|---|---|
| Conformité brief (objectif, 5 étapes, seuils, tolérance zéro, public cible) | ✅ Conforme |
| Sources CNESST citées avec consultation | ✅ Conforme (8 sources, complément tâche 1.1 intégré) |
| Information non vérifiée marquée | ✅ Conforme (§7 ; seuils « à calibrer » ; complément consulté le 31-10) |
| Cohérence avec L2/L3/L4 (seuils G×P, classes P1–P3, « ~70 % », 10 cibles) | ✅ Conforme |
| Français québécois / terminologie CNESST / LSST | ✅ Conforme |

### 3.2 L2 — Grille d'inventaire des risques et scoring G×P (`04-livrables\L2-Grille-inventaire-risques-SST.xlsx`)

| Critère | Résultat |
|---|---|
| Conformité brief / spécification 2.1 | ✅ Conforme (documentaire) |
| Criblage tolérance zéro → P1 sans scoring | ✅ Prévu (spécification) |
| Score = G × P ; classes recalculables | ✅ Prévu (formules natives) |
| Mention « à calibrer » sur paramètres et mode d'emploi | ✅ Confirmé par tâche 1.1 (v1.1) |
| 10 cibles + 5 risques prédominants listés, vérifiés | ✅ Confirmé (v1.1, complément 1.1) |
| Sources CNESST citées avec date ; exemples fictifs étiquetés | ✅ Prévu |

### 3.3 L3 — Modèle de plan d'action SST (`04-livrables\L3-Modele-plan-action-SST.docx` + `.xlsx`)

| Critère | Résultat |
|---|---|
| Champs requis CNESST (§4 étape 4) dans les deux formats | ✅ Conforme (spécification 2.2) |
| Champs suggérés distingués des exigences CNESST | ✅ Conforme (source tâche 1.1 : contenu officiel plus large) |
| Échéances cohérentes P1/P2/P3 | ✅ Conforme |
| Score présenté comme outil interne, non exigence légale | ✅ Conforme (v1.1) |

### 3.4 L4 — Checklist des 10 cibles de tolérance zéro (`04-livrables\L4-Checklist-tolerance-zero.md` + `.docx`)

| Critère | Résultat |
|---|---|
| Principe « action immédiate sans scoring » + conséquences légales | ✅ Conforme |
| En-tête de vérification obligatoire | ✅ Conforme |
| Une case par cible, 10 cibles listées | ✅ Conforme |
| Sources citées avec consultation | ✅ Conforme (source n°5 affiche tolérance zéro) |

## 4. Constats et écarts

1. **Écart mineur — L4 (livrable) :** le libellé de la cible n°2 dans `L4-Checklist-tolerance-zero.md` reste l'ancien format (« Chutes d'une échelle ») alors que le libellé officiel confirmé par la tâche 1.1 (complément §2) et utilisé dans L1/L2/specs est « Chutes de hauteur **à partir d'une échelle** ». → Harmonisation requise dans le .md et le .docx de L4.
2. **Information non vérifiée — L4 :** la note `[À VÉRIFIER TÂCHE 1.1]` subsiste sur les libellés d'action immédiate / contenu exact de l'affiche CNESST avant validation finale. → Décision requise (valider les libellés ou compléter la vérification).
3. **Contrôle de production — L2/L3 :** le recours aux classeurs .xlsx (feuilles, formules G×P, listes déroulantes, mise en forme conditionnelle) est vérifié par la spécification ; une relecture du classeur est recommandée (hors environnement de revue).

## 5. Verdict global

**Verdict : conforme, sous réserve des constats ci-dessus** (harmonisation L4 et clôture de la vérification des libellés). Aucune non-conformité bloquante n'a été identifiée dans les documents revus. Constats ouverts :

- Harmoniser le libellé de la cible n°2 dans L4 (md + docx) avec le libellé officiel.
- Trancher la note `[À VÉRIFIER TÂCHE 1.1]` dans L4.

## 6. Actions et suites

- A1 (2026-11-01, team lead) : harmoniser L4 (libellé cible n°2, md + docx) et clôturer la vérification des libellés d'action immédiate.
- Tâche 4.2 — Rapport final au SiC : en cours (suite du pipeline).

---

*Fin du rapport de validation — tâche 4.1.*
