# Plan de Projet (Project Plan)

**Projet :** IP-Cam-IS-Access  
**Date :** 09/11/2026  
**Version :** 1.0  
**Statut :** Brouillon  

---

## 1. Introduction
Ce document présente le plan de gestion du projet **IP-Cam-IS-Access**, détaillant la stratégie pour atteindre les objectifs de surveillance intelligente par IA locale en haute résolution (4K), tout en respectant les contraintes de latence et de confidentialité.

## 2. Gestion de la Portée (Scope Management)
L'objectif est de livrer une solution complète d'Edge AI sans dérive de périmètre.

* **Processus de contrôle :** Toute demande de fonctionnalité supplémentaire (ex: nouvelles catégories d'objets, nouveaux protocoles) fera l'objet d'une analyse d'impact sur le budget et l'échéancier avant approbation par le Team Lead.
* **Validation :** La portée sera validée par rapport au document `Scope_IP-Cam-IS-Access.md` à chaque étape clé.

## 3. Échéancier (Schedule)
Le projet est divisé en 5 phases principales.

| Phase | Nom de la Phase | Activités Clés | Durée Estimée |
| :--- | :--- | :--- | :--- |
| **P1** | Idéation & Cadrage | Définition des besoins, périmètre et faisabilité. | Terminé |
| **P2** | Conception & Acquisition | Sélection finale du matériel, commande des composants. | 2 semaines |
| **P3** | Mise en œuvre (Build) | Installation du hardware, configuration Linux/Docker/Frigate. | 4 semaines |
| **P4** | Tests & Optimisation | Tests de latence, précision de l'IA, et automatisation. | 2 semaines |
| **P5** | Clôture | Documentation finale et transfert opérationnel. | 1 semaine |

## 4. Gestion des Ressources
### 4.1. Ressources Humaines
* **Chef de Projet :** Coordination et suivi.
* **Expert IA/Edge :** Configuration des modèles VLM et optimisation GPU.
* **Expert Domotique :** Intégration Home Assistant et MQTT.
* **Technicien Réseau :** Installation Wi-Fi 6 et caméras.

### 4.2. Ressources Matérielles
* **Hardware :** Caméras ICSee 4K, Unité de calcul NVIDIA (Jetson/RTX), infrastructure Wi-Fi 6.
* **Logiciels :** Frigate NVR, Ollama/vLLM, Home Assistant.

## 5. Gestion des Coûts
Le budget est alloué selon les postes suivants :
* **Acquisition Matérielle (CAPEX) :** Caméras, unité de calcul, infrastructure réseau.
* **Main d'œuvre (CAPEX) :** Coûts d'installation et de configuration.
* **Coûts Opérationnels (OPEX) :** Électricité et maintenance logicielle (minimaux).

## 6. Gestion des Risques
| Risque | Impact | Probabilité | Plan de Mitigation |
| :--- | :--- | :--- | :--- |
| **Latence > 30s** | Élevé | Moyenne | Utilisation impérative d'un GPU et optimisation des modèles. |
| **Saturation Wi-Fi** | Élevé | Moyenne | Déploiement de bornes Wi-Fi 6 haute performance. |
| **Manque de précision IA** | Moyen | Faible | Fine-tuning des modèles ou sélection de modèles plus robustes. |
| **Retard livraison matériel**| Moyen | Moyenne | Commande anticipée dès la fin de la phase P1. |

## 7. Plan de Communication
| Type de Communication | Fréquence | Destinataires | Canal |
| :--- | :--- | :--- | :--- |
| **Réunion de suivi** | Hebdomadaire | Team Lead, Parties prenantes | Appel vidéo / Présentiel |
| **Rapport d'avancement** | Hebdomadaire | Team Lead | Message OpenBot / Email |
| **Alerte Bloquant** | Immédiat | Team Lead | Message OpenBot (Urgent) |

## 8. Gestion de la Qualité
La qualité sera assurée par des tests rigoureux selon les critères suivants :
* **Test de Latence :** Mesure systématique du temps de réponse bout en bout.
* **Test de Précision :** Validation des détections sur un jeu de données test.
* **Test de Sécurité :** Audit de l'absence de flux sortant vers le cloud.
* **Test d'Intégration :** Vérification de la fiabilité des déclenchements domotiques.

---
*Document généré pour le projet IP-Cam-IS-Access.*
