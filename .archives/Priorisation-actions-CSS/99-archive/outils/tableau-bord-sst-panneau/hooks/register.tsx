import { atom, read, update } from 'claude-code'
import type { Register, EngineInterface } from 'claude-code'

import type { Tableau } from '../types'

const PANE = 'tableau-bord-sst'
const TITRE = 'Projet SST — CSS-UQAC'
const DOSSIER = 'C:\\Users\\fguille\\UQAC\\CSS\\Priorisation-actions-CSS'

const tableau = atom(
  { plugin: 'tableau-bord-sst', key: 'tableau' } as const,
  null as Tableau | null,
  { shape: 'tableau-1' },
)

const fichier = ($: EngineInterface) => `${$.plugin.root}/data/dashboard.json`

async function charger($: EngineInterface) {
  try {
    const texte = await $.fs.read(fichier($))
    const data = JSON.parse(texte as string) as Tableau
    await update($, tableau, () => data)
  } catch {
    // fichier absent ou illisible : on garde la dernière valeur
  }
}

function joursRestants(echeance: string): number {
  const [a = 0, m = 1, j = 1] = echeance.split('-').map(Number)
  const cible = Date.UTC(a, m - 1, j)
  const n = new Date()
  const auj = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate())
  return Math.round((cible - auj) / 86400000)
}

const LIENS = [
  { label: 'SharePoint — classeur', href: 'https://uqacca0.sharepoint.com/sites/TM-TM-Santetscurit-CSSetRSS' },
  { label: 'Power Automate — flux', href: 'https://make.powerautomate.com/manage/flows' },
  { label: 'Microsoft Forms', href: 'https://forms.office.com' },
]

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'tableau',
      description: 'Ouvrir le tableau de bord du projet SST (CSS-UQAC)',
    })
    await charger($)
    void $.ui.open({ id: PANE, title: TITRE })
    return next(e)
  })

  on('command.run', { command: 'tableau' }, async $ => {
    await charger($)
    await $.ui.open({ id: PANE, title: TITRE })
    return { text: 'Tableau de bord ouvert.' }
  })

  // Quand Claude réécrit le fichier de données, le panneau se recharge.
  on('tool.call', async ($, e, next) => {
    const ran = await next(e)
    const chemin = (e as { file_path?: unknown }).file_path
    if (typeof chemin === 'string' && chemin.endsWith('dashboard.json')) await charger($)
    return ran
  }).catch(($, e, next) => next(e))

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text, Button, Link } = $.ui.resolve(e)
    const t = await read($, tableau)

    const ouvrirDossier = () =>
      void $.prompt.submit({
        text: `Ouvre le dossier du projet dans l'Explorateur Windows sur mon poste : ${DOSSIER}`,
      })
    const ouvrirPlan = () =>
      void $.prompt.submit({
        text: `Ouvre le fichier PLAN.md du projet sur mon poste (${DOSSIER}\\PLAN.md).`,
      })
    const rafraichir = () =>
      void $.prompt.submit({
        text:
          'Mets à jour le tableau de bord : relis PLAN.md et 05-validation\\Liste-incoherences-*.md, ' +
          `puis réécris ${fichier($)} (même structure JSON, date du jour dans majLe).`,
      })

    if (!t) {
      return (
        <Box flexDirection="column" gap={1}>
          <Text dimColor>Données du tableau introuvables.</Text>
          <Button key="rafraichir" onPress={rafraichir}>Rafraîchir</Button>
        </Box>
      )
    }

    const j = joursRestants(t.echeance)
    const couleur = j <= 1 ? 'red' : j <= 3 ? 'yellow' : 'green'
    const compte = j > 0 ? `J-${j}` : j === 0 ? "Aujourd'hui" : `Dépassée (${-j} j)`

    return (
      <Box flexDirection="column" gap={1}>
        <Box flexDirection="column">
          <Text weight="bold" size="heading">Priorisation des actions SST</Text>
          <Text>
            Échéance L1–L4 : {t.echeance}{'  '}
            <Text color={couleur} weight="bold">{compte}</Text>
          </Text>
        </Box>

        <Box flexDirection="row" gap={1} flexWrap="wrap">
          <Button key="dossier" variant="primary" onPress={ouvrirDossier}>Ouvrir le dossier</Button>
          <Button key="plan" onPress={ouvrirPlan}>PLAN.md</Button>
          <Button key="rafraichir" onPress={rafraichir}>Rafraîchir</Button>
        </Box>

        <Box flexDirection="column">
          <Text weight="semibold">Livrables</Text>
          {t.livrables.map(l => (
            <Text>
              <Text weight="bold">{l.id}</Text> {l.nom} <Text dimColor>{l.version}</Text> —{' '}
              <Text color={l.statut === 'fait' ? 'green' : 'yellow'}>{l.statut}</Text>
            </Text>
          ))}
        </Box>

        <Box flexDirection="column">
          <Text weight="semibold">À faire ({t.aFaire.length})</Text>
          {t.aFaire.map(a => (
            <Text>• {a}</Text>
          ))}
        </Box>

        <Box flexDirection="column">
          <Text weight="semibold">Dernières décisions</Text>
          {t.decisions.map(d => (
            <Text dimColor>• {d}</Text>
          ))}
        </Box>

        <Box flexDirection="column">
          <Text weight="semibold">Liens</Text>
          {LIENS.map(l => (
            <Link href={l.href} label={l.label} />
          ))}
        </Box>

        <Text dimColor size="footnote">Mis à jour le {t.majLe}</Text>
      </Box>
    )
  })
}
