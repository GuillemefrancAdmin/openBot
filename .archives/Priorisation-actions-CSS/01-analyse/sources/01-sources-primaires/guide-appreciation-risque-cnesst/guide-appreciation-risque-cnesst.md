# Guide du processus de l'appréciation du risque (machines)

**Organisme source :** CNESST (Québec) — Sécurité des machines
**Lien :** https://www.cnesst.gouv.qc.ca/sites/default/files/documents/guide-processus-appreciation-risque.pdf

## Méthode de priorisation
Calcul d'un indice de risque (IR) :

**IR = Gravité (G) × Probabilité (P) × Fréquence d'exposition (F)**

Bandes de priorisation selon le score obtenu :
| Niveau | Score | Action |
|---|---|---|
| Intolérable | 75–125 | Correction immédiate, cessation de l'activité |
| Inacceptable | 50–74 | Correction prioritaire |
| Tolérable (permissible) | 20–49 | Correction planifiée |
| Acceptable | 5–19 | Surveillance, correction non urgente |

## Statut de la source
Primaire, officielle (CNESST, conçu pour la sécurité des machines mais la méthode
IR = G×P×F est généralisable).

## Applicabilité UQAC
Candidat le plus solide comme **méthode de calcul chiffrée** pour la grille UQAC :
origine québécoise, déjà alignée sur le cadre légal LSST, et donne des bandes de
priorité claires et défendables.

## ⚠️ Correction (2026-11-02)
La lecture du document original (notes de la grille UQAC v0.1 et v0.2, 13 octobre 2026, section 4) montre que la formule **IR = G × P × F** et les bandes **75–125 / 50–74 / 20–49 / 5–19** ne figurent pas dans ce guide CNESST : elles proviennent du *Guide d'analyse de risques en SST* de la Ville de Montréal (2010), où les bandes s'appliquent à G × P (G de 5 à 25, P de 1 à 5). Le guide CNESST (machines) fournit plutôt des définitions G1–G4 et P1–P4 et une matrice 4 × 4. Les sections « Méthode de priorisation » et « Applicabilité UQAC » ci-dessus sont donc à lire avec cette réserve ; elles ne doivent pas être citées telles quelles. La matrice 4 × 4 générale de la CNESST est celle du guide « Analyser les risques » (juin 2026) — voir `guide-analyser-risques-cnesst/`.
