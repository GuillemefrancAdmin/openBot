# Rapport de Faisabilité Technique : Analyse par IA Locale (4K)

**Projet :** IP-Cam-IS-Access  
**Date de rédaction :** 09/11/2026  
**Objet :** Évaluation de la capacité d'une IA locale à traiter des snapshots 4K en moins de 30 secondes pour l'automatisation.

---

## 1. Introduction
Ce rapport évalue la viabilité technique de l'utilisation de modèles de vision-langage (VLM) locaux (type LLaVA, Qwen-VL) pour l'analyse de flux provenant de caméras ICSee 4K. L'objectif est de garantir un temps de réponse (latence) inférieur à 30 secondes entre la capture et la détection.

## 2. Analyse des Performances

Les tests de performance montrent une disparité majeure selon l'unité de calcul utilisée (GPU vs CPU) et la résolution traitée.

### 2.1. Performance sur GPU (Recommandé)
L'utilisation d'un processeur graphique dédié permet de respecter largement l'objectif de latence.
- **Modèles (ex: Qwen3-VL 8B / 30B) :** 1,3 à 4 secondes par image "chaude" (une fois le modèle chargé).
- **Avantages :** Haute fidélité (traitement du 4K natif), réactivité immédiate pour l'automatisation.
- **Contrainte :** Nécessite une mémoire vidéo (VRAM) suffisante (ex: ~10 Go pour un modèle 8B, ~22 Go pour un 30B).

### 2.2. Performance sur CPU (Non recommandé pour le 4K)
Le traitement sur processeur seul est nettement trop lent pour un usage en temps réel avec du 4K.
- **Temps de traitement (4K natif) :** Environ **111 à 273 secondes** selon le nombre de threads (Ollama/Qwen3-VL 30B).
- **Compromis de résolution :** En réduisant la résolution (cap à 1 536 pixels), le temps descend à **~38 secondes**, mais cela nuit gravement à la précision de la détection des petits objets ou textes.
- **Verdict CPU :** Échec de l'objectif de < 30s en mode haute fidélité.

### 2.3. Synthèse des Latences
| Configuration | Résolution | Latence estimée | Statut (< 30s) |
| :--- | :--- | :--- | :--- |
| **GPU (RTX / Jetson)** | **4K Natif** | **1 - 5 s** | **✓ Conforme** |
| **CPU (Multi-thread)** | **4K Natif** | **> 100 s** | **— Non conforme** |
| **CPU (Multi-thread)** | **Redimensionné** | **~30 - 40 s** | **— Limite / Risqué** |

## 3. Recommandations Matérielles

Pour atteindre l'objectif de réactivité tout en exploitant la qualité 4K des caméras :

1. **Option Edge (Installation locale sur site) :**
   - **NVIDIA Jetson (série Orin) :** La solution idéale pour l'IA en bordure de réseau. Offre un excellent ratio performance/consommation pour les modèles VLM.
2. **Option Serveur/Station (Installation centralisée) :**
   - **GPU NVIDIA RTX (série 4060 Ti 16GB minimum, idéalement 4080/5080) :** Pour garantir une latence minimale et la possibilité de traiter plusieurs flux en parallèle.
   - *Note sur l'Intel N100 :* Bien que peu coûteux, ce processeur sera insuffisant pour l'analyse IA 4K sans une latence prohibitive.

## 4. Recommandations Logicielles
- **Moteur d'inférence :** `Ollama` pour la simplicité ou `vLLM` si une haute concurrence (plusieurs caméras simultanées) est requise.
- **Gestion de flux :** `Frigate NVR` pour la gestion des flux RTSP et l'intégration avec l'IA.
- **Automatisation :** `Home Assistant` ou `MQTT` pour l'envoi des triggers vers la domotique.

## 5. Conclusion et Risques
L'analyse par IA locale sur des images 4K est **techniquement faisable**, à condition d'utiliser un **accélérateur matériel de type GPU**. 

**Risques identifiés :**
- **Saturation VRAM :** Le choix du modèle doit être proportionnel à la mémoire disponible.
- **Précision vs Vitesse :** Toute tentative de gagner du temps par le redimensionnement (downscaling) des images augmentera le taux de fausses négations (objets non détectés).

---
*Sources : Graphometer.ai (Benchmarks Qwen vision), Agile Software (Sizing GPU), PhotoPrism Benchmarks.*
