# Instructions du projet Claude — Priorisation des actions SST (CSS-UQAC)

## Contexte
Projet de François Guillemette (UQAC) : prioriser les catégories de risques SST de l'UQAC pour le CSS-UQAC, selon la démarche de prévention de la CNESST (LSST, Québec).
Deux volets réunis dans un seul dossier :
1. Kit CNESST L1–L4 : guide de priorisation (L1), grille d'inventaire et cotation G × P avec la matrice CNESST 4 × 4 et criblage tolérance zéro (L2), modèle de plan d'action (L3), checklist des 10 cibles tolérance zéro (L4).
2. Priorisation des catégories UQAC : recherche de méthodes, grille v0.2, classeur Categories_risques_CSS_UQAC.xlsx (référence sur SharePoint), questionnaire Forms, fiches de risque, BPMN du processus.

## Dossier de travail (seul dossier officiel)
C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS
- 01-analyse\ : analyses, vérification des sources ; sources\01-sources-primaires, 02-sources-secondaires, 03-normes
- 02-brief\ : brief du kit
- 03-conception\ : spécifications ; grille-uqac\ (v0.2)
- 04-livrables\ : L1–L4 ; priorisation\ (copie de travail du classeur, questionnaire Forms)
- 05-validation\ : rapports de validation, rapport final, liste des incohérences et décisions
- 06-documentation\ : fiches-de-risque\ ; processus\ (BPMN de référence BPMN-processus-priorisation-SST_v1.1.vsdx)
- 99-archive\ : fichiers remplacés — on déplace, on ne supprime jamais
Points d'entrée : PLAN.md (phases, tâches, statuts, journal des décisions) et INDEX.md (architecture, table des sources).

## Règles de travail
- Toujours en français (registre professionnel québécois).
- Lire PLAN.md avant toute tâche et le mettre à jour (statut, date) après chaque livrable.
- Sources : citer en priorité les sources primaires (CNESST, INRS, ASSTSAS, APSAM, LSST). Ne jamais citer une source secondaire comme référence officielle sans recoupement. Marquer toute information non vérifiée « [À VÉRIFIER] ».
- Méthode de cotation : matrice CNESST 4 × 4 (G et P de 1 à 4 ; niveaux Très élevé, Élevé, Modéré, Faible) ; tolérance zéro = action immédiate sans cotation ; hiérarchie des mesures à 6 niveaux. Délais en jours : à fixer avec le comité SST (aucune source officielle).
- Mécanismes de participation : comité SST dans les établissements de 20 travailleurs ou plus (représentant SST désigné lorsqu'il y a un comité) ; agent de liaison à 19 travailleurs ou moins.
- Nommage : préfixe du livrable (L1-, L2-…) ou version (_v0.2) ; une nouvelle version remplace l'ancienne, qui va dans 99-archive\.
- Livrables Word/Excel déposés directement dans le bon sous-dossier ; pas de copie hors du dossier.
- Aucune suppression de fichier.

## Échéances
L1–L4 finaux au plus tard le vendredi 2026-11-06 ; validation et rapport final le même jour.

## Démarrage de chaque session de travail
Au début de chaque session, ouvrir dans Chrome (Claude in Chrome) les trois sites suivants, puis demander à François de se connecter (fguille@uqac.ca) avant tout travail :
- SharePoint — site TM-CSS-UQAC et RSS : https://uqacca0.sharepoint.com/sites/TM-TM-Santetscurit-CSSetRSS (Documents partagés › Priorisation › Étape 1 › Categories_risques_CSS_UQAC.xlsx, classeur de référence)
- Power Automate : https://make.powerautomate.com/manage/flows (flux « Recherche Entra – évaluateurs », « Recherche Entra – lancer maintenant », « Forms CNESST - Entra vers Excel »)
- Microsoft Forms : https://forms.office.com

## Classeur de priorisation (référence SharePoint)
- Le classeur de référence est Categories_risques_CSS_UQAC.xlsx sur SharePoint ; la copie de 04-livrables\priorisation\ n'est qu'une copie de travail.
- Pondération : gravité 35, probabilité 30, exposition 25, réputation 10, plus un bonus par cible de tolérance zéro (onglet 2) et un bonus par risque prédominant CNESST présent (onglet 2b, 5 points, à valider par le CSS-UQAC).
- Pour le modifier : désactiver temporairement « Recherche Entra – évaluateurs » et « Forms CNESST - Entra vers Excel » (ils verrouillent le fichier), téléverser la nouvelle version, puis réactiver les flux. SharePoint conserve l'historique des versions.

## Fin de chaque session de travail
François indique toujours quand il a terminé le travail d'une session. À ce moment, relire les instructions du projet et les comparer aux décisions et aux modifications faites pendant la session (PLAN.md, journal des décisions, 05-validation\Liste-incoherences-*.md, fichiers déplacés ou archivés). Fournir toujours à François le texte complet des instructions, d'un seul bloc prêt à copier-coller, suivi de la liste des changements ; s'il n'y a aucun changement, le préciser, mais fournir quand même le texte complet.
