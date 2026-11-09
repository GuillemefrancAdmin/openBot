# Design du Flux d'Automatisation : Archivage des Réponses MS Forms

**Projet :** Programme de prévention
**Outil :** Power Automate
**Objectif :** Automatiser le transfert des réponses d'un formulaire Microsoft Forms vers un emplacement d'archivage structuré (SharePoint/Excel) pour assurer la traçabilité et l'analyse des données.

---

## 1. Schéma du Workflow (Mermaid)

```mermaid
flowchart TD
    %% Nodes Definition
    Start((Déclencheur))
    GetDetails[<b style='font-size:14px'>Action 1 : Récupération</b><br/>Obtenir les détails de la réponse]
    CheckData{<b style='font-size:14px'>Condition</b><br/>Données valides ?}
    CreateSP[<b style='font-size:14px'>Action 2 : Archivage</b><br/>Créer un élément SharePoint]
    NotifyAdmin[<b style='font-size:14px'>Action Alternative</b><br/>Alerter l'administrateur]
    SendEmail[<b style='font-size:14px'>Action 3 : Notification</b><br/>Envoyer mail de confirmation]
    End((Fin))

    %% Flow Connections
    Start --> GetDetails
    GetDetails --> CheckData

    %% Decision Paths
    CheckData -- "Oui" --> CreateSP
    CheckData -- "Non" --> NotifyAdmin

    CreateSP --> SendEmail
    SendEmail --> End
    NotifyAdmin --> End

    %% Phase Grouping
    subgraph P1 [PHASE : COLLECTE]
        Start
        GetDetails
    end

    subgraph P2 [PHASE : VALIDATION & TRAITEMENT]
        CheckData
        CreateSP
        NotifyAdmin
    end

    subgraph P3 [PHASE : NOTIFICATION]
        SendEmail
    end

    %% Styling
    classDef trigger fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef action fill:#ffffff,stroke:#333,stroke-width:1px
    classDef decision fill:#fff4dd,stroke:#d4a017,stroke-width:2px
    classDef error fill:#ffebee,stroke:#c62828,stroke-width:1px
    classDef success fill:#e8f5e9,stroke:#2e7d32,stroke-width:1px

    class Start trigger
    class GetDetails,CreateSP,SendEmail,NotifyAdmin action
    class CheckData decision
    class NotifyAdmin error
    class SendEmail success
```

---

## 2. Description Détaillée des Étapes

### 🚀 Déclencheur (Trigger)
*   **Connecteur :** Microsoft Forms
*   **Événement :** *When a new response is submitted* (Lorsqu'une nouvelle réponse est soumise).
*   **Paramètre :** ID du formulaire ciblé.

### 📥 Étape 1 : Récupération des données
*   **Connecteur :** Microsoft Forms
*   **Action :** *Get response details* (Obtenir les détails de la réponse).
*   **Paramètre :** `Response Id` fourni par le déclencheur.
*   **Utilité :** Permet d'extraire les valeurs spécifiques saisies par l'utilisateur dans chaque champ du formulaire.

### ⚖️ Étape 2 : Validation (Conditionnelle)
*   **Type :** Contrôle de condition (*Condition*).
*   **Logique :** Vérifier que les champs critiques (ex: Nom, Date, Type d'incident) ne sont pas vides ou respectent un format spécifique (ex: format date valide).
*   **Branche "Si Oui" :** Procéder à l'archivage.
*   **Branche "Si Non" :** Envoyer une alerte (Action Alternative) pour signaler une soumission incomplète ou erronée.

### 📂 Étape 3 : Archivage (Action Principale)
*   **Connecteur :** SharePoint
*   **Action :** *Create item* (Créer un élément).
*   **Destination :** Liste SharePoint dédiée au "Programme de prévention".
*   **Mapping des données :**
    *   `Titre` $\leftarrow$ [ID de la réponse + Date]
    *   `Nom de l'utilisateur` $\leftarrow$ [Champ Réponse Formulaire]
    *   `Description` $\leftarrow$ [Champ Réponse Formulaire]
    *   `Date de soumission` $\leftarrow$ [Timestamp du formulaire]

### ✉️ Étape 4 : Notification (Optionnelle)
*   **Connecteur :** Office 365 Outlook
*   **Action :** *Send an email (V2)*.
*   **Destinataire :** Responsable SST ou l'utilisateur (si l'email est collecté).
*   **Objet :** Confirmation de réception - [Nom de l'incident/formulaire].
*   **Corps :** Résumé des informations clés pour une lecture rapide.

---

## 3. Recommandations Techniques
*   **Sécurité :** S'assurer que le compte de service utilisé pour le flux possède les droits d'écriture sur la liste SharePoint.
*   **Gestion des erreurs :** Configurer une "Run After" (Exécuter après) sur l'action d'archivage pour gérer les cas de défaillance du service SharePoint.
*   **Évolutivité :** Prévoir l'ajout d'une étape d'exportation vers Excel si des analyses croisées sont nécessaires plus tard.
