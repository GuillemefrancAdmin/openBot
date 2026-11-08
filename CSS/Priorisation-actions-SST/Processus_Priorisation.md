# Processus de Priorisation des Actions SST

Ce document contient la représentation Mermaid du workflow décisionnel pour la priorisation des actions de Santé et Sécurité au Travail.

```mermaid
graph TD
    %% Définition des acteurs (Pools/Lanes implicites par les étapes)
    Start((Début du processus)) --> Step1[<b>Étape 1 : Organisation</b><br/>Identification des domaines prioritaires]
    
    Step1 --> Step2[<b>Étape 2 : Spécialistes SST</b><br/>Évaluation de l'envergure<br/><i>Score = Gravité x Probabilité</i>]
    
    Step2 --> Step3{<b>Étape 3 : Secteurs Opérationnels</b><br/>Évaluation de la faisabilité}

    %% Chemins de décision
    Step3 -- "Mesure possible" --> Step5[<b>Étape 5 : Diffusion</b><br/>Communication officielle au CSS & Direction]
    
    Step3 -- "Mesure impossible" --> Blockage[<b>Analyse du blocage</b><br/>Identification cause racine]
    
    Blockage --> Alt[<b>Recherche d'alternatives</b><br/>Mesures graduelles ou alternatives]
    
    Alt --> Step4[<b>Étape 4 : Arbitrage CSS</b><br/>Médiation et décision finale]
    
    Step2 -. "Conflit Sécurité vs Opérationnel" .-> Step4
    
    Step4 --> Step5
    Step5 --> End((Fin du processus))

    %% Style
    style Start fill:#f9f,stroke:#333,stroke-width:2px
    style End fill:#f9f,stroke:#333,stroke-width:2px
    style Step3 fill:#fff4dd,stroke:#d4a017,stroke-width:2px
    style Step4 fill:#ffcccb,stroke:#a30000,stroke-width:2px
    style Blockage fill:#e1f5fe,stroke:#01579b,stroke-width:2px
```