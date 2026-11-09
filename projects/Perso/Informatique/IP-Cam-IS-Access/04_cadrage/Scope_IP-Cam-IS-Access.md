# Définition du Périmètre du Projet (Project Scope Statement)

**Projet :** IP-Cam-IS-Access  
**Date :** 09/11/2026  
**Version :** 1.0  
**Statut :** Final  

---

## 1. Introduction
Ce document définit les limites du projet **IP-Cam-IS-Access**, incluant les éléments qui seront réalisés, ceux qui en sont exclus, ainsi que les hypothèses et contraintes qui encadrent l'exécution. L'objectif est de garantir une livraison conforme aux attentes et d'éviter toute dérive de portée (scope creep).

## 2. Inclusions (Ce qui est inclus)
Le projet comprend les éléments suivants :
* **Intégration Matérielle :** Configuration et intégration des caméras IP ICSee 4K WiFi dans l'écosystème local.
* **Infrastructure d'Intelligence Artificielle (Edge AI) :** Mise en place d'une unité de calcul locale équipée d'un accélérateur GPU (NVIDIA Jetson ou station RTX) pour le traitement des flux.
* **Analyse Vidéo Avancée :** Implémentation de modèles de vision-langage (VLM) pour la détection, la classification d'objets (humains, véhicules, etc.) et la détection d'événements.
* **Gestion des Flux :** Mise en place d'un serveur de gestion vidéo (ex: Frigate NVR) supportant le streaming 4K via RTSP.
* **Automatisation Domotique :** Intégration avec un système central (ex: Home Assistant) pour le déclenchement d'actions physiques (lumières, sirènes) via MQTT.
* **Système de Notification :** Configuration d'alertes intelligentes enrichies de captures d'écran lors de détections.
* **Archivage Local :** Mise en place d'un système de stockage sécurisé pour l'enregistrement des séquences liées aux événements.

## 3. Exclusions (Ce qui est exclu)
Pour maintenir le focus et respecter le budget/délais, les éléments suivants sont explicitement exclus :
* **Traitement Cloud :** Aucune analyse vidéo ou stockage de données sensibles ne sera effectué via des services tiers (Google, AWS, etc.) pour garantir la confidentialité.
* **Développement d'Applications Mobiles :** Le projet utilisera les interfaces existantes des plateformes choisies (Home Assistant, etc.) et ne développera pas d'application propriétaire.
* **Installation Physique et Câblage :** La pose des caméras et le câblage réseau sont considérés comme hors périmètre (installation DIY ou par un tiers).
* **Maintenance Matérielle Long Terme :** La gestion des pannes matérielles après la phase de mise en service.
* **Analyse sur Processeur (CPU) seul :** Toute tentative d'analyse sans GPU est exclue en raison de l'impossibilité de respecter la latence requise.

## 4. Hypothèses (Assumptions)
* **Connectivité Réseau :** Le site dispose d'une infrastructure Wi-Fi 6 capable de supporter des flux 4K multiples sans congestion.
* **Disponibilité Énergétique :** Une alimentation stable est disponible pour l'unité de calcul (Edge AI) et les caméras.
* **Approvisionnement Matériel :** Les composants critiques (GPU, caméras) seront disponibles selon l'échéancier prévu.
* **Compétences Techniques :** L'équipe dispose des connaissances nécessaires pour la configuration de l'environnement Linux/Docker/Home Assistant.

## 5. Contraintes (Constraints)
* **Performance (Latence) :** Le temps total entre la capture d'un événement et la notification/action doit être inférieur à **30 secondes**.
* **Résolution :** Le système doit traiter et analyser les images en **résolution 4K native** pour maintenir la précision de détection.
* **Souveraineté des Données :** Toutes les données vidéo et les métadonnées d'analyse doivent rester strictement sur le réseau local.
* **Budget :** Le projet doit respecter les enveloppes budgétaires définies dans le Dossier d'Affaires.

## 6. Critères d'Acceptation (Acceptance Criteria)
Le projet sera considéré comme terminé et accepté si :
1. **Détection Réussie :** Les modèles d'IA identifient correctement les objets cibles (humains, véhicules) avec un taux de précision conforme aux tests.
2. **Respect de la Latence :** Les tests de bout en bout confirment une latence de traitement < 30 secondes pour les événements critiques.
3. **Automatisation Fonctionnelle :** Un événement détecté déclenche avec succès une action domotique prédéfinie (ex: allumage d'une lampe).
4. **Intégrité de la Résolution :** Les flux analysés sont de qualité 4K et les captures d'écran sont exploitables.
5. **Confidentialité Vérifiée :** Aucun flux vidéo ou donnée d'analyse n'est détecté sortant vers le cloud lors des tests de sécurité.

---
*Document élaboré sur la base du Dossier d'Affaires et de l'Étude de Faisabilité Technique du projet IP-Cam-IS-Access.*
