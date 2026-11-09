# Note de Cadrage Technique : Projet IP-Cam-IS-Access

**Date :** 08/11/2026
**Version :** 1.0
**Statut :** Brouillon (Phase d'idéation)

---

## 1. Présentation du Projet
Le projet **IP-Cam-IS-Access** consiste à mettre en place un système de surveillance intelligent utilisant des caméras IP WiFi de type **ICSee 4K**. Le système repose sur une analyse d'images par **intelligence artificielle (IA) locale** pour la détection d'événements (humains, mouvements) et déclenche des automatisations domotiques via des protocoles standardisés.

---

## 2. Spécifications Matérielles (Hardware)

### 2.1 Captation Vidéo
*   **Caméras :** Modèles ICSee 4K WiFi (résolution 8MP).
*   **Protocoles de flux :** Support impératif du **RTSP** (Real Time Streaming Protocol) et de l'**ONVIF** pour le contrôle PTZ (Pan-Tilt-Zoom) et la détection de mouvement.
*   **Stockage local (Edge) :** Carte MicroSD (jusqu'à 128 Go) pour le backup direct sur la caméra.

### 2.2 Unité de Traitement IA (Edge Computing)
L'analyse 4K nécessite une puissance de calcul dédiée pour éviter la latence.
*   **Option A (Haute Performance - Recommandée) :** Module **NVIDIA Jetson Orin Nano**. Optimisé pour l'inférence IA (TensorRT) et le traitement de flux multiples.
*   **Option B (Économique / Polyvalente) :** Mini PC (type Intel N100/N95) exploitant **Intel QuickSync** pour le décodage vidéo matériel et **OpenVINO** pour l'inférence IA.
*   **Option C (Entrée de gamme) :** Raspberry Pi 5 (nécessite un accélérateur type Coral USB TPU pour traiter la 4K de manière fluide).

### 2.3 Infrastructure Réseau & Stockage
*   **Réseau :** Routeur WiFi 6 de haute qualité pour supporter le débit élevé des flux 4K sans perte de paquets.
*   **Stockage Centralisé :** Un NAS ou un disque dur externe connecté à l'unité de traitement pour l'archivage des enregistrements analysés.

---

## 3. Spécifications Logicielles (Software)

### 3.1 Système d'Exploitation
*   **Base :** Linux (Ubuntu Server ou Debian) pour la stabilité et la gestion des drivers.
*   **Alternative :** Home Assistant OS (si l'approche est centrée sur la domotique).

### 3.2 Moteur d'Analyse & NVR
*   **Logiciel de gestion (NVR/IA) :** 
    *   **Frigate NVR :** Solution de référence pour l'IA locale (utilise TensorFlow Lite et peut s'appuyer sur un Google Coral).
    *   **Scrypted :** Excellent pour l'intégration rapide et la performance des flux.
*   **Bibliothèques d'IA :** OpenCV (traitement d'image), TensorFlow Lite ou PyTorch (inférence).

### 3.3 Protocoles de Communication & Automatisation
*   **Flux Vidéo :** RTSP (port 554) pour la capture.
*   **Contrôle Caméra :** ONVIF pour les mouvements et les alertes matérielles.
*   **Automatisation :** **MQTT** (Message Queuing Telemetry Transport) comme bus de données pour communiquer les événements IA aux objets connectés.
*   **Plateforme Domotique :** **Home Assistant** ou **Node-RED** pour orchestrer les scénarios (ex: "Si humain détecté la nuit -> Allumer éclairage extérieur").

---

## 4. Résumé des Besoins Techniques

| Composant | Technologie cible | Rôle |
| :--- | :--- | :--- |
| **Caméras** | ICSee 4K (RTSP/ONVIF) | Captation et flux vidéo. |
| **Processeur IA** | NVIDIA Jetson ou Intel OpenVINO | Inférence et analyse d'image. |
| **OS** | Linux (Ubuntu) | Environnement d'exécution. |
| **Moteur IA** | Frigate / TensorFlow Lite | Détection et classification. |
| **Bus de données** | MQTT | Communication entre l'IA et la domotique. |
| **Domotique** | Home Assistant | Orchestration des scénarios. |

---
*Document de cadrage technique pour le projet IP-Cam-IS-Access.*
