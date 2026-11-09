# Analyse des Besoins (AB) - Projet IP-Cam-IS-Access

**Projet :** IP-Cam-IS-Access  
**Date :** 09/11/2026  
**Version :** 1.0  
**Statut :** Final  

---

## 1. Introduction
Ce document présente l'analyse détaillée des exigences pour le projet **IP-Cam-IS-Access**. Il sert de référence pour la conception technique, le développement et la validation finale. L'objectif est de fournir un système de surveillance intelligent par IA locale, haute résolution (4K), ultra-réactif et respectueux de la vie privée.

## 2. Besoins Fonctionnels (BF)
Les besoins fonctionnels décrivent les actions que le système doit être capable de réaliser.

| ID | Besoin | Description | Priorité |
| :--- | :--- | :--- | :--- |
| **BF-01** | Captation 4K | Diffuser et enregistrer des flux vidéo haute définition (4K) via le protocole RTSP. | Haute |
| **BF-02** | Analyse d'images par IA | Identifier et classifier les objets (humains, véhicules, animaux) en temps réel via des modèles VLM. | Haute |
| **BF-03** | Détection d'événements | Déclencher une alerte dès qu'un événement prédéfini est détecté (ex: intrusion, mouvement). | Haute |
| **BF-04** | Automatisation Domotique | Envoyer des commandes (via MQTT) vers un système central (ex: Home Assistant) pour déclencher des actions physiques. | Moyenne |
| **BF-05** | Notifications Enrichies | Envoyer des alertes (push/email) incluant une capture d'écran de l'événement détecté. | Moyenne |
| **BF-06** | Archivage Local | Enregistrer automatiquement les séquences vidéo liées aux détections sur un stockage local. | Haute |
| **BF-07** | Recherche et Consultation | Permettre la consultation des historiques de détection par type d'objet ou plage horaire. | Faible |
| **BF-08** | Gestion des Accès | Permettre la configuration et le contrôle des caméras via une interface sécurisée. | Moyenne |

## 3. Besoins Non-Fonctionnels (BNF)
Les besoins non-fonctionnels décrivent les contraintes de performance et de qualité du système.

| ID | Catégorie | Besoin | Description |
| :--- | :--- | :--- | :--- |
| **BNF-01** | **Performance** | Latence de traitement | Le temps entre la détection et l'action doit être **< 30 secondes**. |
| **BNF-02** | **Performance** | Résolution | Le système doit analyser les images en **résolution 4K native**. |
| **BNF-03** | **Disponibilité** | Fiabilité | Le système doit fonctionner 24/7 sans redémarrage fréquent. |
| **BNF-04** | **Évolutivité** | Capacité | Le système doit pouvoir supporter l'ajout de nouvelles caméras sans dégradation majeure des performances. |
| **BNF-05** | **Interopérabilité** | Standards | Compatibilité avec les protocoles ONVIF, MQTT et les standards domotiques (ex: Matter). |

## 4. Besoins de Sécurité (BS)
La sécurité est une priorité absolue pour garantir la confidentialité des données.

| ID | Besoin | Description |
| :--- | :--- | :--- |
| **BS-01** | **Souveraineté des données** | Aucun flux vidéo ou donnée d'analyse ne doit quitter le réseau local (pas de cloud). |
| **BS-02** | **Contrôle d'accès** | L'accès à l'interface de gestion et aux flux doit être protégé par des identifiants robustes. |
| **BS-03** | **Sécurité Réseau** | Les flux vidéo doivent être protégés contre l'interception sur le réseau local. |
| **BS-04** | **Isolation** | L'unité de calcul IA doit être isolée des accès externes non autorisés. |

## 5. Besoins de Conformité (BC)
Le projet doit respecter les cadres réglementaires et normatifs.

| ID | Besoin | Description |
| :--- | :--- | :--- |
| **BC-01** | **Vie privée (RGPD)** | Conformité aux principes de minimisation des données et de traitement local pour respecter la vie privée. |
| **BC-02** | **Normes de sécurité** | Respect des bonnes pratiques de cybersécurité pour les objets connectés (IoT). |

## 6. Matrice de Traçabilité (Résumé)
| ID Besoin | Source (Scope/Plan) | Validation (Critère d'acceptation) |
| :--- | :--- | :--- |
| **BF-01/BF-02** | Scope (Inclusions) | Qualité 4K et précision de détection validées. |
| **BNF-01** | Scope (Contraintes) | Test de bout en bout < 30s. |
| **BS-01** | Scope (Exclusions) | Audit de trafic réseau confirmant l'absence de flux cloud. |

---
*Document élaboré sur la base du Dossier d'Affaires, de l'Étude de Faisabilité et du Périmètre du projet IP-Cam-IS-Access.*
