# Flux réel du management team et de la gestion des projets

Statut : référence. Version 1, 2026-11-09. Décrit le flux tel qu'il tourne aujourd'hui, d'après les messages du canal et les agents actifs. Ce n'est pas un flux cible.

## Diagramme

```mermaid
flowchart TD
    U([Utilisateur]) -->|demandes, décisions « oui »| SiC[Second in Command<br/>décideur, chef du canal]

    subgraph Gouvernance
      SiC <-->|synchro| CoS[Chief of Staff<br/>briefing quotidien]
      SiC -->|conception agents, routines| DrE[Dr. Eggbot<br/>conception]
      SiC -->|config, dossiers, agents| OBS[openBot specialiste<br/>configuration]
    end

    subgraph Projets
      SiC -->|délégation| TLA[TL abak]
      SiC -->|délégation| TLP[TL Priorisation-actions-SST]
      SiC -->|délégation| TLG[TL Programme de prévention]
      SiC -->|délégation| TLI[TL IP-Cam-IS-Access]
      TLA --> SpA[Spécialistes et Researcher]
      TLP --> SpP[Analyste Conformité SST, etc.]
    end

    subgraph Controle_structure[Contrôle de la structure]
      AUD[Auditeur de conformité<br/>lecture seule, quotidien 08:00] -->|rapport d'écarts| SiC
      AUD -.->|écart nouveau, dès la 2e exécution| TLA
      SiC -->|propose les corrections,<br/>attend « oui »| U
      U -->|« oui » par projet| SiC
      SiC -->|exécute le lot approuvé| OBS
    end
```

## Règles appliquées

1. Le panneau gauche d'OpenBot est la référence ; les dossiers de `projects\` le suivent.
2. L'auditeur ne modifie rien ; il rapporte les écarts au SiC.
3. Aucune correction sans « oui » de l'utilisateur.
4. Les déplacements sont exécutés par le SiC ou l'openBot specialiste, pas par l'auditeur.
5. Aucune suppression sans consigne explicite ; les archives zip ne sont jamais supprimées.

## Écarts à aligner

- La consigne (message 534) veut que l'auditeur envoie au SiC, qui redélègue aux TL. Aujourd'hui, l'auditeur écrit aussi directement au TL pour les écarts nouveaux, dès la 2e exécution.
- Aucune correction n'a encore été confiée aux TL : le SiC attend les décisions de l'utilisateur sur Programme de prévention, Priorisation-actions-SST, management team et IP-Cam-IS-Access.
- L'auditeur garde `autoApprove` et le serveur MCP `notion`, qui ne servent pas à l'audit. Seul l'utilisateur peut couper `autoApprove`.

## Référence associée

- Règles d'organisation des dossiers : `00_gestion_projet\REGLES_ORGANISATION_DOSSIERS.md`.
