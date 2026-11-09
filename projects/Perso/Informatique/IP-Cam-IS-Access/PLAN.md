# PLAN - IP-Cam-IS-Access

**Description :** Intégration de caméras IP ICSee 4K WiFi pour analyse par IA locale et automatisation domotique (snapshots toutes les 30s).
**Statut actuel :** Exécution

## Phases et Tâches

### Phase 01 : Idéation
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1.1 | Définir le périmètre technique (matériel et logiciel) | Researcher | - | Note de cadrage | - | fait | - |
| 1.2 | Lister les besoins fonctionnels de base | Researcher | 1.1 | Liste des besoins | - | fait | - |

### Phase 02 : Opportunité
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2.1 | Étude de faisabilité technique (IA locale) | Researcher | 1.2 | Rapport de faisabilité | - | fait | - |

### Phase 03 : Dossier d'affaires
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 3.1 | Préparer le Dossier d'Affaires (DA) | Researcher | 2.1 | DA_*.docx | - | fait | - |

### Phase 04 : Cadrage
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 4.1 | Définir le périmètre du projet | Researcher | 3.1 | Scope_*.docx | - | fait | - |

### Phase 05 : Planification
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 5.1 | Rédiger le plan de projet | Researcher | 4.1 | PP_*.docx | - | fait | - |
| 5.2 | Élaborer l'analyse de besoins | Researcher | 4.1 | AB_*.docx | - | fait | - |
| 5.3 | Réaliser l'analyse de solutions | Researcher | 5.2 | AS_*.docx | - | fait | - |

### Phase 06 : Exécution
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 6.1 | Mise en œuvre technique | Researcher | 5.3 | Code/Config | - | fait | - |

### Phase 07 : Clôture
| Num | Tâche | Responsable | Dépendances | Livrable | Échéance | Statut | Risques |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 7.1 | Rapport de fermeture | Researcher | 6.1 | RF_*.docx | - | fait | - |

## Journal des décisions
| Date | Décision | Auteur | Raison | Impact |
| :--- | :--- | :--- | :--- | :--- |
| 2026-11-09 | Note de cadrage technique rédigée | Researcher | Task 1.1 completed | Ready for 1.2 |
| 2026-11-09 | Attribution de la tâche 1.2 au Researcher | Team Lead | Lancement de la phase d'étude des besoins |
| 2026-11-09 | Besoins fonctionnels rédigés | Researcher | Task 1.2 complétée | Ready for 2.1 |
| 2026-11-09 | Validation technique IA locale : usage de GPU impératif pour latence < 30s (4K) | Researcher | Task 2.1 complétée | Hardware doit inclure un GPU (Jetson/RTX) |
| 2026-11-09 | Attribution de la tâche 3.1 au Researcher | Team Lead | Lancement de la phase Dossier d'Affaires |
| 2026-11-09 | Dossier d'Affaires (DA) rédigé | Researcher | Task 3.1 complétée | Prêt pour la phase de Cadrage |
| 2026-11-09 | Définition du périmètre (Scope) rédigée | Researcher | Task 4.1 complétée | Prêt pour la phase de Planification |
| 2026-11-09 | Plan de projet (PP) rédigé | Researcher | Task 5.1 complétée | Prêt pour l'analyse de besoins |
| 2026-11-09 | Analyse de besoins (AB) rédigée | Researcher | Task 5.2 complétée | Prêt pour l'analyse de solutions |
| 2026-11-09 | Analyse de solutions (AS) réalisée | Researcher | Task 5.3 complétée | Prêt pour la mise en œuvre |
| 2026-11-09 | Choix de l'Option 2 (Hub Centralisé) pour l'analyse de solutions | Team Lead | Meilleure évolutivité et puissance pour les modèles VLM | Phase 06 : focus sur station avec GPU RTX |
| 2026-11-09 | Attribution de la tâche 6.1 au Researcher | Team Lead | Lancement de la phase d'exécution technique |
| 2026-11-09 | Projet clôturé | Team Lead | Tâche 7.1 terminée | Fin du projet |
