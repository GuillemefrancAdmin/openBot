# Rapport d'Analyse des Processus Actuels - Projet abbak

**Phase :** 04 - Cadrage
**Date :** 08/11/2026
**Statut :** Document de travail (basé sur l'analyse des besoins et l'absence de documentation formelle)

---

## 1. Introduction

Ce rapport présente l'analyse des processus actuels de la DMIRE dans le cadre du projet **abbak**. Suite à l'absence de documentation formelle (SOP, manuels de procédures) consultable dans le répertoire du projet, cette analyse se concentre sur l'identification des écarts entre les besoins théoriques exprimés par les parties prenantes et la réalité opérationnelle perçue. 

L'objectif est de fournir une structure de collecte de données (questions ciblées) pour clarifier le fonctionnement "as-is" (tel quel) avant de définir la solution cible.

---

## 2. Synthèse des besoins vs Réalité documentée

L'analyse comparative entre les besoins identifiés en phase 4.1 et la documentation disponible révèle un vide informationnel critique concernant le fonctionnement réel des processus.

| Besoin Identifié | Statut de la connaissance actuelle | Écart / Risque identifié |
| :--- | :--- | :--- |
| **Reporting & Dashboards (Direction)** | **Inconnu** | Manque de visibilité sur les méthodes actuelles d'extraction et de consolidation des données pour le pilotage. |
| **Intégration M365 & Interopérabilité (STI)** | **Inconnu** | Incertitude sur les interfaces (API, fichiers plats, manuels) avec les systèmes actuels (ERP, comptabilité). |
| **Mobilité & Saisie Terrain (Métier)** | **Inconnu** | Inconnu si la saisie actuelle est centralisée, déconnectée, ou repose sur des supports papier/Excel isolés. |
| **Gestion Documentaire (Collaboratif)** | **Inconnu** | Risque de silos d'information si les processus de partage actuels ne sont pas compris. |

---

## 3. Cadre de Découverte (Questions ciblées pour le client)

Afin de combler ces lacunes, les questions suivantes doivent être posées aux différentes parties prenantes lors des entretiens de cadrage.

### 3.1 Questions pour la Direction (Pilotage & Décision)
1.  **Méthode de Reporting :** Comment consolidez-vous actuellement les indicateurs de performance (KPI) ? (Ex: réunions manuelles, fichiers Excel consolidés, rapports de logiciels tiers ?)
2.  **Fréquence & Format :** À quelle fréquence avez-vous besoin de visibilité sur les coûts et l'avancement ? Quel format de rapport (tableau de bord visuel, liste de données, résumé exécutif) est le plus utile ?
3.  **Indicateurs Critiques :** Quels sont les 3 indicateurs dont vous ne pouvez pas vous passer pour piloter le projet ?

### 3.2 Questions pour le STI (Technique & Sécurité)
1.  **Flux de Données :** Comment les données circulent-elles actuellement entre les systèmes (ex: de l'ERP vers la comptabilité) ? Est-ce par export/import manuel ou flux automatisés ?
2.  **Architecture Actuelle :** Quels sont les systèmes "sources de vérité" pour les données financières et de ressources ?
3.  **Contraintes d'Intégration :** Existe-t-il des restrictions techniques ou des protocoles de sécurité spécifiques pour l'interconnexion de nouveaux outils (ex: restriction d'API, nécessité de passer par un serveur intermédiaire) ?
4.  **Gouvernance des données :** Quelles sont les règles actuelles de résidence et de conformité des données pour les nouveaux outils cloud ?

### 3.3 Questions pour les Utilisateurs Métier (Opérationnels & Techniciens)
1.  **Processus de Saisie :** Comment enregistrez-vous vos heures et vos dépenses aujourd'hui ? (Ex: application mobile, ordinateur au bureau, papier, Excel ?)
2.  **Points de Friction :** Quelles sont les étapes les plus chronophages ou les plus complexes dans votre gestion quotidienne des tâches ?
3.  **Mobilité :** Dans quelles situations avez-vous le plus besoin d'accéder à l'information ou de saisir des données hors du bureau (ex: sur un site client, en déplacement) ?
4.  **Collaboration :** Comment recevez-vous et transmettez-vous les informations relatives aux projets (ex: courriels, appels, réunions, fichiers partagés) ?

---

## 4. Prochaines Étapes

1.  **Conduite d'entretiens :** Utiliser ces questions pour mener des sessions de collecte auprès de chaque groupe de parties prenantes.
2.  **Modélisation "As-Is" :** Traduire les réponses en schémas de processus actuels pour valider la compréhension.
3.  **Analyse d'écarts (Gap Analysis) :** Comparer les processus "as-is" avec les besoins "to-be" pour définir le périmètre précis de la solution Microsoft 365.

---
*Document préparé pour servir de base à l'analyse de solution.*
