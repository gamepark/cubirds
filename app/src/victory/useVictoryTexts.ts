import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper } from '@gamepark/cubirds/helpers/CollectionHelper'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { useTranslation } from 'react-i18next'
import { getWinners } from '../scoring/getWinners'

/** In French: « Victoire d’Alex », but « Victoire de Camille » */
const startsWithVowel = (name: string) => /^[aeiou]/i.test(name.normalize('NFD'))

/** Who wins, in big, and how */
export const useVictoryTexts = () => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const me = usePlayerId<PlayerId>()
  const winners = rules ? getWinners(rules) : []
  const player = usePlayerName(winners[0])
  if (!rules || !winners.length) return undefined
  const collection = new CollectionHelper(rules, winners[0])

  const getTitle = () => {
    if (winners.length > 1) return t('victory.tie', 'Shared victory!')
    if (winners[0] === me) return t('victory.you', 'Victory!')
    return t('victory.player', { defaultValue: '{player} wins!', player, vowel: String(startsWithVowel(player)) })
  }
  const getReason = () => {
    if (collection.hasAllSpecies) return t('victory.species', '7 different species')
    if (collection.hasFamilies) return t('victory.families', '2 species of 3 birds')
    return t('victory.birds', { defaultValue: '{birds, plural, one {# bird} other {# birds}}', birds: collection.birds })
  }
  return { title: getTitle(), reason: getReason() }
}
