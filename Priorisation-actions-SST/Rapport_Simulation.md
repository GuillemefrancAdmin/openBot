# Rapport de Simulation : Processus de Priorisation SST

**Date de simulation :** 6 novembre 2026
**Objet :** Validation de la robustesse du workflow et de la conformité réglementaire par l'application d'un cas d'étude concret.
**Référentiels utilisés :** 
- `Workflow_Priorisation_SST.md`
- `Criteres_Evaluation.md`
- Cadre réglementaire CNESST / LSST

---

## 1. Introduction

Ce rapport présente les résultats de quatre scénarios de simulation conçus pour tester l'intégrité du processus de priorisation des actions en Santé et Sécurité au Travail (SST). L'objectif est de confirmer que le système respecte les priorités de la CNESST (Tolérance Zéro), les critères de scoring, la hiérarchie des contrôles et le mécanisme de gestion des exceptions.

## 2. Cas d'étude : Entrepôt de Logistique "Alpha"

L'entrepôt "Alpha" est un milieu de travail de taille moyenne comprenant des zones de stockage en hauteur, des zones de préparation de commandes manuelles et une zone de réception de marchandises.

### Inventaire des risques identifiés pour la simulation :
1. **Risque A :** Exposition à des poussières de silice lors du déchargement de matériaux bruts.
2. **Risque B :** Troubles musculosquelettiques (TMS) dus à des postures contraignantes en zone de colisage.
3. **Risque C :** Chute de plain-pied due à des traces d'huile sur le sol de la zone de maintenance.
4. **Risque D :** Travail sur échelle pour l'entretien des luminaires.

---

## 3. Déroulement des Simulations

### Simulation #1 : Priorité Absolue (Criblage Tolérance Zéro)
*   **Cible :** Risque A (Poussières de silice).
*   **Action du processus :**
    1. **Criblage :** Le risque est identifié comme appartenant à la catégorie "Tolérance Zéro" (Cible 6 : Poussières de silice).
    2. **Décision :** L'action est classée en **Priorité 1 — Immédiate** sans passer par l'étape de scoring G×P.
*   **Résultat :** **CONFORME**. Le processus respecte l'obligation d'action immédiate pour les risques critiques.

### Simulation #2 : Scoring et Classification (Risque Prédominant)
*   **Cible :** Risque B (Ergonomie/TMS).
*   **Action du processus :**
    1. **Criblage :** Risque prédominant (Ergonomie).
    2. **Scoring (Étape 2) :** 
        * Gravité (G) : 3 (Arrêt de travail court).
        * Probabilité (P) : 4 (Fréquent).
        * **Score G×P = 12.**
    3. **Classification :** Classé en **Priorité 1** (Score ≥ 12).
*   **Résultat :** **CONFORME**. Le scoring mathématique est cohérent avec la nature du risque.

### Simulation #3 : Conflit et Boucle de Rétroaction (Feedback Loop)
*   **Cible :** Action proposée pour le Risque A (Installation d'un système de captation à la source).
*   **Conflit (Étape 3) :** Le secteur opérationnel déclare une **impossibilité** (Disponibilité des ressources = 1 / Impact processus = 1).
*   **Action du processus :**
    1. **Déclenchement :** Activation de la boucle de rétroaction (Étape A).
    2. **Analyse :** Blocage identifié comme *Financier/Technique* (coût trop élevé).
    3. **Alternative (Étape B) :** Proposition d'une mesure administrative (rotation des tâches) et d'un contrôle technique moindre (masques FFP3).
    4. **Réévaluation :** Le secteur accepte l'alternative graduelle.
*   **Résultat :** **CONFORME**. Le mécanisme de médiation et de recherche d'alternatives fonctionne comme prévu.

### Simulation #4 : Audit de la Hiérarchie des Contrôles
*   **Cible :** Risque D (Chute de hauteur - Échelle).
*   **Action proposée par un utilisateur :** "Fournir des harnais de sécurité aux employés".
*   **Action du processus (Audit) :**
    1. **Analyse de la mesure :** La mesure est identifiée comme un **EPI** (dernier recours).
    2. **Contrôle de conformité :** Le système signale que la hiérarchie n'est pas respectée. Il exige l'exploration de :
        * Élimination (ex: plateforme stable).
        * Contrôle technique (ex: garde-corps).
*   **Résultat :** **CONFORME**. Le processus agit comme un garde-fou contre la dépendance excessive aux EPI.

---

## 4. Conclusion et Recommandations

| Indicateur | Statut | Note |
| :--- | :---: | :--- |
| Respect Tolérance Zéro | ✓ | Implémenté et fonctionnel. |
| Cohérence Scoring G×P | ✓ | Mathématiquement validé. |
| Gestion des exceptions | ✓ | Boucle de rétroaction opérationnelle. |
| Hiérarchie des contrôles | ✓ | Audit de conformité efficace. |

**Verdict final :** Le processus est **prêt pour un déploiement opérationnel**. 

**Recommandation :** Prévoir une formation courte pour les évaluateurs (Secteurs) sur la distinction entre "Impossibilité technique" et "Inconvénient opérationnel" pour éviter une surcharge de la boucle de rétroaction.
