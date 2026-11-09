# Dossier d'Affaires : Projet IP-Cam-IS-Access

**Date :** 09/11/2026  
**Version :** 1.0  
**Statut :** Final  

---

## 1. Sommaire Exécutif
Le projet **IP-Cam-IS-Access** vise à déployer un système de surveillance intelligente basé sur l'utilisation de caméras IP ICSee 4K WiFi couplées à une intelligence artificielle locale. Contrairement aux solutions cloud traditionnelles, ce projet privilégie le traitement "Edge" (en bordure de réseau) pour garantir une confidentialité totale, une latence ultra-faible et une absence de frais d'abonnement récurrents. L'étude de faisabilité technique confirme que l'usage d'un processeur graphique (GPU) est impératif pour traiter les flux 4K en moins de 30 secondes.

## 2. Introduction
Dans un contexte de montée en puissance de la domotique et de la cybersécurité, la gestion des flux vidéo haute définition nécessite une infrastructure capable de supporter l'analyse par IA en temps réel. Ce dossier d'affaires présente la justification stratégique, technique et économique de l'investissement requis pour mettre en place une solution robuste et souveraine.

## 3. Analyse des Besoins
Le système doit répondre aux exigences suivantes, issues de la phase d'idéation :

### 3.1. Besoins Fonctionnels
- **Captation Haute Définition :** Streaming 4K via protocole RTSP.
- **Analyse par IA :** Détection d'événements (mouvement, présence humaine, véhicules), classification d'objets et analyse en temps réel.
- **Automatisation :** Déclenchement d'actions via MQTT ou Home Assistant (ex: allumage de lumières, sirènes).
- **Notifications Intelligentes :** Alertes enrichies de captures d'écran.
- **Gestion et Archivage :** Stockage local sécurisé et recherche dans l'historique.

### 3.2. Besoins Non-Fonctionnels
- **Confidentialité :** Traitement local des données sans transit par le cloud.
- **Performance :** Latence de traitement < 30 secondes par snapshot.
- **Interopérabilité :** Compatibilité avec les standards Matter et les protocoles domotiques (MQTT, ONVIF).

## 4. Étude de Marché
### 4.1. Tendances du Secteur
Le marché de la vidéo intelligente connaît une croissance annuelle composée (CAGR) de 13,67% (2026-2031). On observe deux mouvements majeurs :
1. **Le passage du Cloud vers l'Edge AI :** Pour pallier les problèmes de vie privée et de bande passante, les utilisateurs se tournent vers des solutions de traitement local.
2. **La standardisation via Matter :** L'interopérabilité entre marques devient un critère d'achat essentiel.

### 4.2. Analyse Concurrentielle
- **Solutions Cloud (Nest, Arlo, Ring) :** Offrent une grande facilité d'installation mais imposent des abonnements mensuels coûteux et posent des risques pour la vie privée.
- **Solutions DIY/Open-Source (Frigate, Home Assistant, Reolink) :** Offrent une souveraineté totale et une personnalisation poussée, mais demandent une expertise technique initiale plus élevée. Le projet IP-Cam-IS-Access se positionne dans ce second segment, haut de gamme et performant.

## 5. Solution Technique Proposée
### 5.1. Architecture Matérielle (Hardware)
Pour respecter les contraintes de latence 4K, l'architecture repose sur :
- **Capteurs :** Caméras IP ICSee 4K WiFi.
- **Unité de Calcul (Edge) :** NVIDIA Jetson Orin (pour une solution compacte) ou Station avec GPU NVIDIA RTX (pour une solution centralisée).
- **Réseau :** Infrastructure Wi-Fi 6 pour supporter les flux 4K massifs.

### 5.2. Architecture Logicielle (Software)
- **Inférence IA :** Ollama ou vLLM pour le déploiement de modèles de vision (Qwen-VL, LLaVA).
- **Gestionnaire de flux :** Frigate NVR.
- **Orchestrateur Domotique :** Home Assistant.

## 6. Justification Économique
### 6.1. Analyse des Coûts (Estimation)
| Poste de dépense | Type | Description | Estimation |
| :--- | :--- | :--- | :--- |
| **Caméras ICSee 4K** | CAPEX | Acquisition des unités | [À préciser] |
| **Unité de calcul (GPU)** | CAPEX | NVIDIA Jetson ou RTX | [À préciser] |
| **Infrastructure Réseau** | CAPEX | Bornes Wi-Fi 6 | [À préciser] |
| **Installation & Setup** | CAPEX | Configuration logicielle et intégration | [À préciser] |
| **Maintenance & Électricité**| OPEX | Consommation et mises à jour | Faible |
| **Abonnements Cloud** | OPEX | Aucun (Économie réalisée) | **0,00 $ / mois** |

### 6.2. Retour sur Investissement (ROI)
L'investissement initial (CAPEX) est compensé par l'absence de frais de service récurrents (OPEX). Contrairement aux solutions propriétaires où les coûts augmentent avec le nombre de caméras et d'utilisateurs, le modèle IP-Cam-IS-Access offre une stabilité financière à long terme et une protection contre l'inflation des services cloud.

## 7. Analyse des Risques
- **Risque de Latence :** Un processeur CPU seul échouerait à traiter le 4K en < 30s. *Mitigation : Utilisation obligatoire d'un GPU.*
- **Complexité de mise en œuvre :** Nécessite une configuration logicielle précise. *Mitigation : Utilisation de solutions éprouvées comme Frigate et Home Assistant.*
- **Saturations Bande Passante :** Le flux 4K est exigeant. *Mitigation : Déploiement du Wi-Fi 6.*

## 8. Conclusion
Le projet IP-Cam-IS-Access est une solution d'avenir, alliant performance de pointe, respect de la vie privée et optimisation des coûts opérationnels. La validation technique de l'usage du GPU permet de confirmer la viabilité du projet pour une exploitation en temps réel.

---
*Sources : Mordor Intelligence (Market Report), Parks Associates (Smart Home Research), Graphometer.ai (Benchmarks).*
