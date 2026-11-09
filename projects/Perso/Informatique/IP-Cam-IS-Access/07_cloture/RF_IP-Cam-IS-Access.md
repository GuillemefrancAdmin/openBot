# Rapport de Fermeture de Projet (Project Closure Report)

**Projet :** IP-Cam-IS-Access  
**Date :** 09/11/2026  
**Version :** 1.0  
**Statut :** Final  

---

## 1. Résumé du Projet
Le projet **IP-Cam-IS-Access** avait pour objectif la mise en place d'un système de surveillance intelligente par IA locale, capable de traiter des flux vidéo en haute résolution (4K) avec une latence minimale, tout en garantissant la confidentialité absolue des données par un traitement "Edge". 

Le projet a atteint ses objectifs en livrant une architecture basée sur Docker, intégrant des outils de pointe tels que Frigate NVR pour la gestion vidéo, vLLM pour l'inférence IA haute performance, et Home Assistant pour l'orchestration domotique.

## 2. Bilan des Objectifs et Livrables

| Objectif / Livrable | État | Commentaire |
| :--- | :---: | :--- |
| **Analyse de Besoins (AB)** | ✓ | Exigences détaillées et validées. |
| **Dossier d'Affaires (DA)** | ✓ | Justification économique et stratégique établie. |
| **Périmètre (Scope)** | ✓ | Délimitation claire des inclusions/exclusions. |
| **Étude de Faisabilité** | ✓ | Validation de l'usage impératif du GPU. |
| **Analyse de Solutions (AS)** | ✓ | Choix de l'option "Hub Centralisé" validé. |
| **Plan de Projet (PP)** | ✓ | Planification des phases et des ressources effectuée. |
| **Mise en œuvre Technique** | ✓ | Socle Docker et guides de configuration livrés. |

## 3. Leçons Apprises

### 3.1. Points Positifs
* **Choix de l'Architecture Edge :** La décision de traiter les données localement a éliminé les coûts d'abonnement cloud et a simplifié la gestion de la confidentialité.
* **Utilisation de Docker :** L'approche par conteneurs a permis une déploiement rapide et une gestion cohérente des services complexes (vLLM, Frigate).
* **Sélection du Matériel :** L'accent mis sur le GPU dès la phase de faisabilité a évéité des échecs de performance critiques liés à l'usage de processeurs (CPU) seuls.

### 3.2. Points d'Amélioration / Défis
* **Gestion de la VRAM :** La gestion de la mémoire vidéo pour les modèles VLM est un point sensible qui nécessite un monitoring étroit lors de l'ajout de nouvelles caméras.
* **Complexité de l'intégration :** L'interopérabilité entre les différents composants (MQTT, RTSP, API vLLM) demande une configuration rigoureuse des réseaux virtuels Docker.

## 4. Acceptation Formelle
Par la présente, le projet **IP-Cam-IS-Access** est déclaré clos. Les livrables techniques et documentaires ont été vérifiés et répondent aux critères d'acceptation définis en phase de cadrage.

**Signataire (Team Lead) :** __________________________  
**Date :** __________________________

---
*Rapport de clôture généré pour le projet IP-Cam-IS-Access.*
