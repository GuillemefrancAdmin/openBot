# Tableau de bord du projet SST (mod Claude)

Panneau affiché à droite du chat dans Claude (Cowork). Il présente l'échéance L1–L4, les livrables, les tâches ouvertes, les dernières décisions et les liens SharePoint, Power Automate et Forms. Il offre trois boutons : « Ouvrir le dossier », « PLAN.md » et « Rafraîchir ». La commande `/tableau` rouvre le panneau.

## Recréer le panneau dans une nouvelle session
Le panneau n'existe que pendant une session. Au démarrage, Claude :
1. lit les fichiers de ce dossier (`.claude-plugin/plugin.json`, `hooks/hooks.json`, `hooks/register.tsx`, `types/index.d.ts`, `data/dashboard.json`) ;
2. charge le skill `plugin-authoring` et les recopie à l'identique dans `/root/.claude/dev-mods/<session>/tableau-bord-sst/` ;
3. met `data/dashboard.json` à jour à partir de PLAN.md et de `05-validation\Liste-incoherences-*.md`.

François répond ensuite « Turn them on » à la question qui s'affiche ; le panneau s'ouvre à la fin du tour.

## Fichiers
- `hooks/register.tsx` : le code du panneau
- `data/dashboard.json` : les données affichées (à garder à jour)
- `types/index.d.ts` : le contrat de données
