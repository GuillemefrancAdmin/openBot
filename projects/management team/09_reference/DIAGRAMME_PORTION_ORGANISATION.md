# Diagramme : portion organisation

Comment la structure est décidée et appliquée. Schéma tel que validé dans le canal management team.

```mermaid
flowchart TD
    Panneau["Panneau gauche OpenBot<br/>source de vérité"] -->|hiérarchie| Regles["REGLES_ORGANISATION_DOSSIERS.md"]
    Regles -->|gabarit underscore| Gab2["Gabarit des sous-dossiers"]
    U([Utilisateur]) -->|« oui » par lot| SiC2[Second in Command]
    SiC2 -->|exécute le lot approuvé| OBS[openBot specialiste]
    OBS --> Disque["D:\Github\openBot\projects"]
    AUD2[Auditeur] -->|rapport d'écarts| SiC2
    SiC2 -->|propose les corrections| U
```

Écart à aligner : le message 534 demande que l'auditeur passe par le SiC avant les TL. Aujourd'hui il écrit aussi directement au TL dès la 2e exécution.
