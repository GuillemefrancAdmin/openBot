# Diagramme : portion projet

Comment un projet est suivi et contrôlé. Schéma tel que validé dans le canal management team.

```mermaid
flowchart TD
    SiC[Second in Command] -->|délégation| TL[Team Lead du projet]
    TL --> Sp[Spécialistes et Researcher]
    TL -->|dossiers de travail| Dossiers["projects\work ou Perso\...\nom-du-projet"]
    Dossiers --> Gab["PLAN.md + gabarit 00 à 99"]
    AUD["Auditeur de conformité<br/>lecture seule, quotidien 08:00"] -->|écarts| SiC
    AUD -.->|écart nouveau| TL
```

Référence associée : `00_gestion_projet\REGLES_ORGANISATION_DOSSIERS.md`.
