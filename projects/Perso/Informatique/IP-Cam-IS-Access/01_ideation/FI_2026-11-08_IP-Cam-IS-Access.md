# Fiche d'Initiative (FI)
**Projet :** IP-Cam-IS-Access
**Date :** 2026-11-08
**Statut :** En cours de formalisation

## 1. Description de l'idée
Mise en place d'un système de vision par ordinateur intermittent pour une maison intelligente. Utilisation de 4 caméras IP ICSee 4K WiFi pour capturer des snapshots toutes les 30 secondes. Les images seront analysées par une IA locale (ex: Ollama/Llava) pour déclencher des automatisations domotiques (ex: Home Assistant).

## 2. Objectifs
- Intégration de flux vidéo WiFi 4K dans un environnement local.
- Analyse d'images par IA sans passage par le cloud.
- Automatisation de réactions domotiques basées sur la détection visuelle.

## 3. Analyse de l'Avocat du Diable (Risques)
- **Dépendance Cloud :** Risque que les caméras ICSee nécessitent un cloud propriétaire, bloquant l'accès RTSP/ONVIF local.
- **Stabilité WiFi :** Le transfert de snapshots 4K peut saturer ou échouer si le signal est instable.
- **Puissance IA :** L'inférence sur des images 4K doit rester inférieure à 30s pour ne pas créer de latence.
- **Latence de boucle :** Le délai entre l'événement et l'action domotique doit être minimal.

## 4. Stack Technologique Proposée
- **Hardware :** Caméras ICSee 4K WiFi, Serveur IA local (GPU/NPU).
- **Logiciel :** Home Assistant (Domotique), Ollama (IA), Python (Scripting).
- **Protocoles :** RTSP, HTTP (Snapshots), API Home Assistant.

## 5. Plan d'Action Initial
1. **Validation Technique :** Tester l'accès RTSP/ONVIF direct des caméras.
2. **Setup IA :** Installer Ollama et valider les temps d'inférence sur images 4K.
3. **Développement :** Créer le script de capture/analyse/action.
4. **Intégration :** Connecter le script à Home Assistant.
