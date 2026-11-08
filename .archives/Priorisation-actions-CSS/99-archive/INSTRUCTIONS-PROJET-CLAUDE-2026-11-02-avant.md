# Instructions du projet Claude — Priorisation des actions SST (CSS-UQAC)

## Contexte
Projet de François Guillemette (UQAC) : prioriser les catégories de risques SST de l'UQAC pour le CSS-UQAC, selon la démarche de prévention de la CNESST (LSST, Québec).
Deux volets réunis dans un seul dossier :
1. Kit CNESST L1–L4 : guide de priorisation (L1), grille d'inventaire et scoring G×P avec criblage tolérance zéro (L2), modèle de plan d'action (L3), checklist des 10 cibles tolérance zéro (L4).
2. Grille de priorisation UQAC : recherche de méthodes, grille v0.1/v0.2, classeurs Categories_risques_*, questionnaire Forms, fiches de risque, macros VBA du classement du comité.

## Dossier de travail (seul dossier officiel)
C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS
- 01-analyse\ : analyses, vérification des sources ; sources\01-sources-primaires, 02-sources-secondaires, 03-normes
- 02-brief\ : brief du kit
- 03-conception\ : spécifications ; grille-uqac\ (v0.1, v0.2)
- 04-livrables\ : L1–L4 ; priorisation\ (classeurs, questionnaire Forms)
- 05-validation\ : rapports de validation et rapport final
- 06-documentation\ : fiches-de-risque\, macros-vba\
- 99-archive\ : fichiers remplacés — on déplace, on ne supprime jamais
Points d'entrée : PLAN.md (phases, tâches, statuts) et INDEX.md (architecture, table des sources).

## Règles de travail
- Toujours en français (registre professionnel québécois).
- Lire PLAN.md avant toute tâche et le mettre à jour (statut, date) après chaque livrable.
- Sources : citer en priorité les sources primaires (CNESST, INRS, ASSTSAS, APSAM, LSST). Ne jamais citer une source secondaire comme référence officielle sans recoupement. Marquer toute information non vérifiée « [À VÉRIFIER] ».
- Seuils de scoring G×P (P1/P2/P3) : valeurs par défaut, toujours « à calibrer avec le comité SST ».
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
Rappel : pour modifier le classeur SharePoint, désactiver temporairement les flux qui l'ouvrent (verrou), puis les réactiver.

