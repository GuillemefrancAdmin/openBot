# Spécification — Bonus « risques prédominants » dans le classement des catégories

- **Projet :** Priorisation des actions SST (CSS-UQAC)
- **Date :** 2 novembre 2026 — v1.0
- **Statut :** **appliquée** le 2 novembre 2026 dans le classeur SharePoint (version 21.0). Écarts avec la section 3 : le bonus est en ligne 28 de l'onglet 4 (sous le total des critères) ; les colonnes ajoutées au tableau 3 sont I et J (après « Rang ») ; au tableau 1, la colonne G « Bonus risques prédominants (points, inclus dans le total) » suit le total. Les 5 risques sont initialisés à « À évaluer ».
- **Décision :** François, 2 novembre 2026 (option B) — le repérage des risques prédominants CNESST influence le classement des catégories, comme la tolérance zéro.
- **Fichier visé :** `Categories_risques_CSS_UQAC.xlsx` sur le SharePoint Teams (TM-CSS-UQAC et RSS › Documents partagés › Priorisation › Étape 1). Modification à faire par François dans Excel ; la copie du dossier de projet n'est qu'une copie de travail.
- **Processus :** étape « Repérer les risques prédominants CNESST présents » du BPMN `06-documentation\processus\BPMN-processus-priorisation-SST_v1.1.vsdx`.

---

## 1. Principe

Chaque risque prédominant CNESST **présent dans l'organisation** ajoute un bonus de points à la catégorie CNESST à laquelle il se rattache. Le bonus s'ajoute une seule fois, peu importe le nombre de fiches d'évaluation, exactement comme le bonus tolérance zéro.

**Total d'une catégorie = points cumulés des évaluations + bonus tolérance zéro + bonus risques prédominants.**

## 2. Les 5 risques prédominants et leur catégorie CNESST

Les 5 risques ciblés par la CNESST « représentent environ 70 % de toutes les lésions que nous traitons » (Catégories de priorités en SST, consultée le 31 octobre 2026 — confirmé par la tâche 1.1).

| # | Risque prédominant (libellé officiel) | Catégorie CNESST associée (onglet 1) |
|---|---|---|
| 1 | Risques ergonomiques — efforts excessifs ; postures contraignantes | Risques ergonomiques |
| 2 | Risques psychosociaux liés au travail — violence ; harcèlement ; exposition à un événement potentiellement traumatique | Risques psychosociaux liés au travail |
| 3 | Exposition au bruit | Risques physiques |
| 4 | Chutes de même niveau | Risques pouvant affecter la sécurité |
| 5 | Risque d'être frappé, coincé ou écrasé par un objet ou de l'équipement | Risques pouvant affecter la sécurité |

La correspondance des risques 3 à 5 avec une catégorie est un choix du projet, fondé sur les exemples donnés par la CNESST pour chaque catégorie (onglet 1) : à valider par le CSS-UQAC.

## 3. Modifications du classeur

### 3.1 Nouvel onglet « 2b. Risques prédominants CNESST » (à placer après l'onglet 2)

Même présentation que l'onglet 2 (description, instructions, zone de saisie encadrée) :

| Colonne | Contenu |
|---|---|
| A — # | 1 à 5 |
| B — Risque prédominant (CNESST) | Libellés du tableau 2 ci-dessus |
| C — Catégorie CNESST associée | Formule vers l'onglet 1 (ex. `='1. Catégories de risque CNESST'!$B$10` pour les risques ergonomiques), comme à l'onglet 2 |
| D — Exemples de situations à l'UQAC (à valider) | Texte libre (ex. bruit : ateliers, salles mécaniques ; chutes de même niveau : glace et neige sur le campus) |
| E — Présent dans l'organisation ? | Liste déroulante Oui / Non / À évaluer — zone encadrée rouge tant qu'une réponse manque |

Sous le tableau, une **synthèse par catégorie** : pour chacune des 6 catégories, `NB.SI.ENS(C:C ; catégorie ; E:E ; "Oui")` = nombre de risques prédominants présents. Les catégories non retenues à l'onglet 1 sont ignorées, comme à l'onglet 2.

### 3.2 Onglet « 4. Priorisation des catégories »

- **Tableau 2 (pondération)** : ajouter, sous la ligne « Tolérance zéro (bonus) », une ligne **« Risque prédominant (bonus) »** — description : « Points ajoutés pour chaque risque prédominant CNESST présent dans la catégorie (onglet 2b) » ; points en texte bleu, modifiables. **Valeur proposée : 5 points** (la moitié du bonus tolérance zéro, puisque la tolérance zéro impose en plus une action immédiate) — **à valider par le CSS-UQAC**.
- **Tableau 3 (synthèse)** : ajouter deux colonnes après « Bonus tolérance zéro (points) » : « Risques prédominants présents (nb) » (lue dans la synthèse de l'onglet 2b) et « Bonus risques prédominants (points) » (= nb × points du tableau 2). Le **Total** devient : points cumulés + bonus tolérance zéro + bonus risques prédominants. Le rang se recalcule sur ce total.
- **Tableau 1 (résultat)** : ajouter la colonne « Bonus risques prédominants » entre « Bonus tolérance zéro » et « Total ».

### 3.3 Onglet « 0. Mode d'emploi »

- Tableau des étapes : ajouter l'étape « 2b. Risques prédominants CNESST — Responsable SST — indiquer pour chacun des 5 risques prédominants s'il est présent (Oui, Non ou À évaluer) — résultat : nombre de risques prédominants présents par catégorie, utilisé pour le bonus de l'étape 5 ».
- Section « Calcul du classement » : ajouter la ligne « Bonus risques prédominants = nombre de risques prédominants présents dans la catégorie × points du bonus ; ajouté une seule fois ».

### 3.4 Ce qui ne change pas

Formulaire Forms, onglet « 3. Évaluateurs », onglet « 3. Réponses Forms », pondération des quatre critères (35 / 30 / 25 / 10) et bonus tolérance zéro.

## 4. Vérification après modification

1. Avec tous les risques prédominants à « Non », le classement doit être identique à celui d'avant la modification.
2. Mettre « Exposition au bruit » à « Oui » : seule la catégorie « Risques physiques » gagne 5 points (ou la valeur retenue).
3. Mettre une catégorie à « Non » à l'onglet 1 : ses risques prédominants ne doivent plus compter.

## 5. Point à faire valider par le CSS-UQAC

- Valeur du bonus (5 points proposés).
- Rattachement des risques « bruit », « chutes de même niveau » et « frappé, coincé ou écrasé » à leur catégorie.
