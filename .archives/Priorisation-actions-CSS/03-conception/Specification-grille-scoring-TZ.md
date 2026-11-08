# Spécification — Grille d'inventaire des risques et scoring G × P (tâche 2.1)

**Projet :** Priorisation-actions-SST
**Répertoire projet :** `C:\Users\fguille\UQAC\CSS\Priorisation-actions-CSS\`
**Rédigé par :** Team lead — Priorisation-actions-SST
**Date :** 31 octobre 2026 (v1.1)
**Base de contenu :** `01-analyse\Dossier-analyse-Priorisation-actions-SST-CNESST.md` (30 octobre 2026), section 6 — sources consultées le 30 octobre 2026 ; complément de vérification (tâche 1.1) — `01-analyse\Complement-verification-sources.md`, consulté le 31 octobre 2026
**Livrables couverts :** L2 (`04-livrables\L2-Grille-inventaire-risques-SST.xlsx`) et la partie « méthode de scoring » du guide L1

> **Statut des faits (v1.1) :** les éléments ci-dessous proviennent du dossier d'analyse (sources CNESST citées, section 6) et du complément de vérification de la tâche 1.1 (déposé le 2026-10-31, consulté le 31 octobre 2026). La vérification est faite : les points confirmés par la tâche 1.1 sont confirmés ici, et les points non vérifiés le sont encore et sont marqués comme tels. La tâche 2.3 a levé les marques **[À VÉRIFIER TÂCHE 1.1]** pour les points désormais confirmés.

> **Révision v1.2 — 2 novembre 2026 (décisions de François, voir `05-validation\Liste-incoherences-2026-11-02.md`) — PRÉVAUT sur les sections ci-dessous :**
> 1. Cotation : gravité G et probabilité P de **1 à 4** (définitions du guide CNESST « Analyser les risques », juin 2026) ; niveau lu dans la **matrice CNESST 4 × 4** (Très élevé, Élevé, Modéré, Faible). Plus de score sur 25, plus de seuils P1/P2/P3.
> 2. Tolérance zéro : priorité absolue, sans cotation (inchangé).
> 3. Ordre de traitement : tolérance zéro → niveau → gravité (règle CNESST) → risque prédominant (choix du kit, à valider).
> 4. Délais : horizons CNESST (immédiat, court, moyen, long terme) ; délais en jours laissés vides, à fixer avec le comité SST.
> 5. Hiérarchie des mesures : **6 niveaux** CNESST (élimination, remplacement, contrôle technique, signaux, mesures administratives, moyens et EPI/EPC).
> 6. Exemples fictifs communs à L1, L2 et L3 : R-001 à R-006 (tolérance zéro ×2, Très élevé, Élevé, Modéré, Faible).
> 7. Mécanismes : comité SST ≥ 20 travailleurs (représentant désigné s'il y a un comité) ; agent de liaison ≤ 19 travailleurs.
> Les livrables L1 (v2.0), L2 (v2.0) et L3 (v2.0) appliquent cette révision.

---

## 1. Objectif de la spécification

Définir le contenu, les colonnes, les règles de calcul et les contraintes du classeur Excel L2 : une grille d'inventaire des risques avec scoring gravité × probabilité (G × P) et colonne de criblage tolérance zéro, conforme à la démarche de prévention CNESST (« identifier, analyser, corriger, contrôler »).

Principes directeurs (dossier d'analyse §2.1, §4) :
- Le niveau de risque se détermine par **gravité du dommage** × **probabilité d'occurrence**.
- Avant tout scoring, on **crible la tolérance zéro** : un risque touchant une des 10 cibles → action immédiate, sans attendre le scoring (dossier d'analyse §2.2, §4 étape 2).
- La CNESST ne fixe pas de seuils chiffrés ; elle exige que la méthode soit **documentée et cohérente** — les seuils sont donc paramétrables et marqués « à calibrer avec le comité/représentant SST » (dossier d'analyse §4, note).
- L'analyse des risques doit être **documentée par écrit** dans les milieux ayant un programme de prévention, consultable par le comité SST / représentant SST / agent de liaison (dossier d'analyse §2.1, §5).

## 2. Structure du classeur L2 (`L2-Grille-inventaire-risques-SST.xlsx`)

| Feuille | Rôle |
|---|---|
| `0-Parametres` | Échelles G et P (ancres), seuils de classes de priorité, liste des 10 cibles tolérance zéro, liste des risques prédominants — **toutes les valeurs modifiables par l'employeur** |
| `1-Inventaire-risques` | Grille principale : un risque par ligne, scoring et classe de priorité calculés automatiquement |
| `2-Lecture-methode` | Mode d'emploi court (ordre des étapes, définition des classes, rappel « à calibrer », sources) — alimente aussi la partie méthode du guide L1 |

### 2.1 Feuille `0-Parametres`

**Bloc A — Échelle de gravité G (1–5)** (ancres issues du dossier d'analyse §4 étape 3 ; ancres détaillées — **confirmées par la tâche 1.1** : la CNESST ne fixe pas d'ancres chiffrées G/P, ce sont des choix pratiques documentés) :

| Valeur | Ancre par défaut |
|---|---|
| 1 | Négligeable — premier secours simple, pas d'arrêt de travail |
| 2 | Mineure — blessure légère avec arrêt de travail court |
| 3 | Modérée à grave — lésion avec incapacité temporaire prolongée |
| 4 | Très grave — incapacité permanente partielle / hospitalisation majeure |
| 5 | Catastrophique — décès ou incapacité permanente totale |

**Bloc B — Échelle de probabilité P (1–5)** (ancres issues du dossier d'analyse §4 étape 3 : « fréquence d'exposition et vraisemblance d'occurrence » ; ancres détaillées — **confirmées par la tâche 1.1** : la CNESST ne fixe pas d'ancres chiffrées P, ce sont des choix pratiques documentés) :

| Valeur | Ancre par défaut |
|---|---|
| 1 | Très improbable — jamais observé, exposition rare |
| 2 | Improbable — observation isolée dans le passé |
| 3 | Possible — incidents/premiers secours documentés ou exposition fréquente sans événement grave |
| 4 | Probable — événements répétés ou quasi-accidents récents |
| 5 | Quasi certaine — événement récent, exposition continue et non contrôlée |

**Bloc C — Seuils de classes de priorité (valeurs par défaut)** :

| Classe | Règle par défaut | Échéance cible (dossier d'analyse §4) |
|---|---|---|
| **P1 — Immédiate** | Tolérance zéro, ou score ≥ 12–15 selon l'échelle retenue | Avant toute nouvelle exposition / ≤ 7 jours |
| **P2 — Court terme** | Risque prédominant CNESST, ou score moyen (ex. 6–11) | 30 à 90 jours |
| **P3 — Planifiée** | Autres risques, score faible (ex. ≤ 5) | Prochain cycle de plan d'action |

> ⚠️ Mention obligatoire dans la feuille et le guide : **« Seuils par défaut — à calibrer avec le comité SST / représentant SST. La CNESST ne fixe pas de chiffres ; elle exige une méthode documentée et cohérente. »** (dossier d'analyse §4, note) — seuils par défaut (≥ 12–15 → P1, 6–11 → P2, ≤ 5 → P3) **confirmés par la tâche 1.1** comme valeurs paramétrables, à calibrer avec le comité/représentant SST.

**Bloc D — 10 cibles de tolérance zéro** (liste issue du dossier d'analyse §2.2 ; contenu exact **confirmé par la tâche 1.1** — voir `01-analyse\Complement-verification-sources.md`) :
1. Chutes de hauteur de plus de 3 mètres — 2. Chutes de hauteur à partir d'une échelle — 3. Effondrement d'un échafaudage — 4. Effondrement des parois d'un creusement non étançonné — 5. Exposition aux poussières d'amiante — 6. Exposition aux poussières de silice — 7. Exposition au monoxyde de carbone — 8. Exposition aux zones dangereuses d'une machine (pièces en mouvement ; énergies non contrôlées) — 9. Électrisation (contact avec une ligne électrique aérienne sous tension ; exposition à de l'énergie électrique non contrôlée) — 10. Roches instables

**Bloc E — Risques prédominants CNESST (5)** (dossier d'analyse §2.2 ; « **environ 70 % de toutes les lésions que nous traitons** » — **confirmé par la tâche 1.1**) :
1. Ergonomie/TMS — 2. Psychosocial (violence, harcèlement, événement potentiellement traumatique) — 3. Bruit — 4. Chutes de même niveau — 5. Frappé/coincé/écrasé par un objet ou équipement

### 2.2 Feuille `1-Inventaire-risques` — colonnes (ordre fixe)

| # | Colonne | Type / règle |
|---|---|---|
| A | ID risque | Texte, format `R-001`, unique |
| B | Date d'identification | Date |
| C | Secteur / lieu de travail | Texte libre |
| D | Tâche ou activité concernée | Texte libre |
| E | Danger / phénomène dangereux identifié | Texte libre (source : inspections, registre accidents/incidents/premiers secours, enquêtes, observations — dossier d'analyse §4 étape 1) |
| F | Travailleuses et travailleurs exposés | Texte libre (effectif ou groupe) |
| G | **Criblage tolérance zéro** | Liste déroulante : `Non` / `Oui — cible n°…` (les 10 cibles du bloc D). Si `Oui` → la classe de priorité est forcée à **P1**, sans scoring |
| H | Gravité G (1–5) | Entier 1–5, validation de données ; obligatoire si criblage = Non |
| I | Probabilité P (1–5) | Entier 1–5, validation de données ; obligatoire si criblage = Non |
| J | **Score = G × P** | Formule `=H*I` (vide si G ou P vide) |
| K | Risque prédominant CNESST ? | Liste déroulante : `Non` / un des 5 risques du bloc E. Si `Oui` → classe au moins **P2** (dossier d'analyse §4, ligne Priorité 2) |
| L | **Classe de priorité** | Formule automatique (voir §3) — non modifiable à la main |
| M | Mesures de contrôle déjà en place | Texte libre |
| N | Action requise ? | Liste déroulante : `Oui` / `Non` ; si `Oui`, l'action est reprise dans le plan d'action (L3, spécification 2.2) |
| O | Hiérarchie du moyen retenu | Liste déroulante : Éliminer / Substituer / Contrôle technique / Contrôle administratif / EPI — dernier recours (dossier d'analyse §3) |
| P | Remarques | Texte libre |

### 2.3 Feuille `2-Lecture-methode`

Contenu minimal : ordre des étapes (inventaire → criblage TZ → scoring G×P → classes → plan d'action → suivi, dossier d'analyse §4), définition des trois classes avec échéances cibles, rappel « seuils à calibrer », rappel de l'obligation de documentation écrite et de consultation par le comité/representant SST (dossier d'analyse §2.1, §5), liste des sources CNESST avec date de consultation (30 octobre 2026) — dossier d'analyse section 6.

## 3. Règles de calcul (feuille `1-Inventaire-risques`, colonne L)

Ordre d'évaluation (du plus prioritaire au moins) :
1. **Criblage tolérance zéro = Oui** → `P1 — Immédiate` (sans scoring ; dossier d'analyse §2.2, §4 étape 2).
2. Sinon, si **score ≥ seuil P1** (paramètre du bloc C, par défaut 15) → `P1 — Immédiate`.
3. Sinon, si **risque prédominant = Oui** ou **score ≥ seuil P2** (par défaut 6) → `P2 — Court terme`.
4. Sinon → `P3 — Planifiée`.

> Les seuils exacts sont lus dans la feuille `0-Parametres` : toute modification des paramètres recalcule les classes. Mention « à calibrer » visible sur les deux feuilles.

## 4. Contraintes de production (L2)

- Français québécois, terminologie CNESST/LSST ; aucun fait ni chiffre inventé — tout élément non vérifié est marqué comme tel.
- Formules et listes déroulantes fonctionnelles sans macros (validation de données + formules natives).
- Mise en forme conditionnelle : P1 = rouge, P2 = orange, P3 = jaune (convention visuelle, non normative).
- Exemples fictifs étiquetés « EXEMPLE FICTIF » sur une ligne dédiée ou dans la feuille méthode — jamais présentés comme des données réelles.
- Sources citées avec date de consultation (dossier d'analyse section 6) ; CSA Z1002 / ISO 31010 = références seulement, non sources normatives du contenu (décision du brief).

## 5. Critères d'acceptation (L2)

- [ ] Les trois feuilles existent avec le contenu minimal de §2.
- [ ] Criblage TZ → classe forcée P1, sans scoring requis.
- [ ] Score = G × P calculé automatiquement ; classes recalculées si les paramètres changent.
- [ ] Mention « à calibrer avec le comité/représentant SST » présente sur `0-Parametres` et `2-Lecture-methode`.
- [x] Les 10 cibles TZ et les 5 risques prédominants listés, avec statut de vérification (confirmé par la tâche 1.1 — complément `01-analyse\Complement-verification-sources.md` déposé le 2026-10-31 —) après la tâche 2.3.
- [ ] Sources CNESST citées avec date de consultation ; exemples fictifs étiquetés.

## 6. Sources (dossier d'analyse, section 6 — consultées le 30 octobre 2026)

1. CNESST — *Analyser les risques du milieu de travail* : https://www.cnesst.gouv.qc.ca/fr/prevention-securite/organiser-prevention/sante-securite-travail-pour-tous/demarche-prevention/analyser-risques-milieu-travail
2. CNESST — *Catégories de priorités en santé et sécurité du travail* : https://www.cnesst.gouv.qc.ca/fr/prevention-securite/informations-prevention/categories-priorites-sst
3. CNESST — *Démarche de prévention (identifier, corriger, contrôler)* : https://www.cnesst.gouv.qc.ca/fr/prevention-securite/organiser-prevention/sante-securite-travail-pour-tous/demarche-prevention
4. CNESST — *Guide « Analyser les risques »* : https://www.cnesst.gouv.qc.ca/fr/organisation/documentation/formulaires-publications/guide-analyser-risques
5. CNESST — *Affiche des tolérances zéro* : https://www.cnesst.gouv.qc.ca/fr/organisation/documentation/formulaires-publications/tolerance-zero-fiche
6. Loi sur la santé et la sécurité du travail (LSST), L.R.Q., c. S-2.1 : http://legisquebec.gouv.qc.ca/fr/showdoc/cs/s-2.1
7. Complément — Vérification des faits clés (tâche 1.1) : `01-analyse\Complement-verification-sources.md` (consulté le 31 octobre 2026)
