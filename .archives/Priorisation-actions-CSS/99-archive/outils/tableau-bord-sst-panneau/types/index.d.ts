export type Livrable = { id: string; nom: string; version: string; statut: string }
export type Tableau = {
  majLe: string
  echeance: string
  statutGlobal: string
  livrables: Livrable[]
  aFaire: string[]
  decisions: string[]
}

declare module 'claude-code' {
  interface PluginState {
    'tableau-bord-sst': { tableau: Shaped<Tableau | null> }
  }
}
