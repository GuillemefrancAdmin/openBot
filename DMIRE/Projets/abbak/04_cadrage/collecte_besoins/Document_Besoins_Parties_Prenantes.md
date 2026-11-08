# Document de Besoins des Parties Prenantes - Projet abbak

**Phase :** 04 - Cadrage (Collecte des besoins)
**Date :** 06/11/2026
**Statut :** Brouillon (basé sur les enjeux identifiés)

---

## 1. Introduction
Ce document recense les besoins préliminaires identifiés pour le projet **abbak**, visant à optimiser la gestion via l'écosystème Microsoft 365. L'objectif est de fournir une base de travail pour le cadrage fonctionnel et technique.

---

## 2. Besoins par Profil de Partie Prenante

### 2.1 Direction (Décideurs & Sponsors)
*Enjeux : Pilotage, visibilité et retour sur investissement.*

*   **Besoins Fonctionnels :**
    *   **Tableaux de bord de pilotage (Dashboards) :** Accès rapide à des indicateurs clés de performance (KPI) via Power BI.
    *   **Reporting automatisé :** Réception de rapports périodiques (hebdomadaires/mensuels) sans intervention manuelle.
    *   **Visibilité budgétaire :** Suivi en temps réel de l'utilisation des ressources et de la santé financière du projet.
*   **Besoins de Décision :**
    *   Outils d'aide à la décision basés sur des données consolidées et fiables.

### 2.2 STI (Service des Technologies de l'Information)
*Enjeux : Sécurité, conformité, intégration et pérennité.*

*   **Besoins Techniques & Sécurité :**
    *   **Intégration Microsoft 365 :** Utilisation des licences existantes (Power BI, Power Automate, SharePoint) et respect des politiques de sécurité de l'organisation.
    *   **Gestion des accès :** Contrôle granulaire des permissions (Azure AD / Entra ID) pour chaque outil.
    *   **Conformité des données :** Garantie de la résidence des données et respect des normes de sécurité internes.
*   **Besoins d'Infrastructure :**
    *   **Interopérabilité :** Capacité des nouveaux outils à communiquer avec les systèmes existants (ERP, comptabilité).
    *   **Maintenance & Support :** Documentation technique claire pour le support de niveau 2/3.

### 2.3 Utilisateurs Métier (Techniciens & Opérationnels)
*Enjeux : Ergonomie, mobilité et efficacité sur le terrain.*

*   **Besoins d'Interface (UX/UI) :**
    *   **Simplicité d'utilisation :** Interfaces intuitives pour réduire le temps de formation et les erreurs de saisie.
    *   **Saisie simplifiée :** Réduction du nombre de clics et des champs obligatoires non essentiels.
*   **Besoins de Mobilité :**
    *   **Accès Mobile :** Possibilité de saisir des données (temps, dépenses, rapports de terrain) directement via tablette ou smartphone (Power Apps).
    *   **Mode déconnecté / Synchronisation :** Capacité de travailler ou de consulter certaines informations même avec une connectivité limitée.
*   **Besoins de Collaboration :**
    *   **Notifications pertinentes :** Alertes via Microsoft Teams pour les tâches urgentes ou les changements de statut.
    *   **Accès centralisé :** Retrouver toute la documentation nécessaire au travail quotidien au même endroit (SharePoint/Teams).

---

## 3. Synthèse des Enjeux Majeurs

| Enjeu | Description | Priorité |
| :--- | :--- | :--- |
| **Interface Utilisateur** | Nécessité d'une interface spécifique adaptée aux métiers techniques. | Élevée |
| **Mobilité** | Capacité de saisie sur le terrain (mobile/tablette). | Élevée |
| **Intégration M365** | Exploitation optimale de Power BI et Power Automate. | Élevée |
| **Sécurité/STI** | Alignement total avec les standards technologiques de la DMIRE. | Élevée |

---
**Note :** Ce document est une base de travail. Il devra être validé et complété par des entretiens directs avec les parties prenantes pour transformer ces besoins "théoriques" en spécifications fonctionnelles.
