# Rapport de Conformité : Critères d'Évaluation SST

**Date :** 6 novembre 2026
**Objet :** Validation de la conformité des critères d'évaluation et des échelles de notation par rapport aux normes de la CNESST et à la LSST.
**Référentiel d'audit :** `Criteres_Evaluation.md`

---

## 1. Introduction

Ce rapport évalue la validité technique et réglementaire des critères de scoring et d'évaluation proposés pour le processus de priorisation des actions SST. L'objectif est de s'assurer que la méthodologie permet une prise de décision objective, traçable et conforme aux obligations légales de l'employeur.

## 2. Audit des Critères de Risque (Étape 2)

### 2.1 Échelle de Gravité (G)
*   **Analyse :** L'échelle 1-5 couvre l'ensemble du spectre, de l'incident mineur au décès/incapacité majeure. 
*   **Conformité :** Conforme à la démarche de l'analyse des risques de la CNESST qui exige d'évaluer les conséquences maximales.
*   **Point fort :** L'inclusion explicite du niveau 5 (Décès/Incapacité majeure) assure que les risques les plus critiques sont correctement catégorisés.

### 2.2 Échelle de Probabilité (P)
*   **Analyse :** L'échelle 1-5 est basée sur la fréquence d'occurrence (de "Très Rare" à "Quasi-certain").
*   **Conformité :** Conforme aux pratiques reconnues de gestion des risques (ISO 31010). 
*   **Observation :** La distinction entre "Occasionnel" et "Fréquent" est claire et permet une granularité nécessaire au calcul du score G×P.

### 2.3 Niveau de Conformité Réglementaire
*   **Analyse :** L'ajout d'un critère de conformité (Critique/Modéré/Faible) est une excellente pratique.
*   **Conformité :** Directement aligné avec l'obligation de l'employeur de corriger les violations de la LSST. Le déclencheur "Arrêt immédiat" pour le niveau "Critique" est indispensable.

## 3. Audit de l'Impact Opérationnel (Étape 3)

L'évaluation de la faisabilité terrain est cruciale pour l'acceptabilité des mesures.

*   **Disponibilité des ressources :** L'échelle permet de distinguer un besoin d'investissement lourd (Score 1) d'une ressource déjà disponible (Score 5).
*   **Impact sur les processus :** Crucial pour l'arbitrage (Étape 4). Un score de 1 (Majeur) déclenchera correctement la boucle de rétroaction.
*   **Résistance au changement :** L'intégration de la dimension psychosociale (résistance) renforce la robustesse du plan d'action final.

## 4. Alignement avec les piliers CNESST

| Pilier | Statut | Preuve de conformité |
| :--- | :---: | :--- |
| **Analyse des risques** | ✓ | Utilisation des critères G et P pour le calcul du niveau de risque. |
| **Hiérarchie des contrôles** | ✓ | (Via l'audit de la simulation T3) Le système force l'évaluation des contrôles techniques avant les EPI. |
| **Tolérance Zéro** | ✓ | Le processus prévoit un criblage prioritaire pour les 10 cibles de la CNESST. |
| **Documentation** | ✓ | Les échelles de notation imposent la traçabilité (note explicative pour les scores extrêmes). |

## 5. Conclusion et Recommandations

**Verdict : CONFORME.**

Les critères d'évaluation sont robustes, scientifiquement fondés et respectent l'esprit de la Loi sur la santé et la sécurité du travail. Ils permettent une priorisation qui ne sacrifie pas la sécurité au profit de l'opérationnel sans un arbitrage formel (CSS).

**Recommandation pour le déploiement :**
Lors de la formation des évaluateurs, insister sur la **considération du pire scénario** pour la Gravité (Point 3 du guide d'objectivité) afin d'éviter une sous-estimation systématique des risques par commodité opérationnelle.
