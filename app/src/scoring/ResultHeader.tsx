import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper } from '@gamepark/cubirds/helpers/CollectionHelper'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { useTranslation } from 'react-i18next'

/** Who wins, and how: 7 species, 2 species of 3 birds, or the most birds when the cards ran out */
export const ResultHeader = () => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const me = usePlayerId<PlayerId>()
  const winners = rules?.players.filter((player) => rules.players.every((other) => rules.rankPlayers(player, other) <= 0)) ?? []
  const player = usePlayerName(winners[0])
  if (!rules || !winners.length) return null
  const collection = new CollectionHelper(rules, winners[0])
  if (winners.length > 1) return <>{t('result.tie', { defaultValue: 'No more cards: the victory is shared with {birds, plural, one {# bird} other {# birds}}', birds: collection.birds })}</>
  const isMine = winners[0] === me
  if (collection.hasAllSpecies) return <>{isMine ? t('result.species.you', 'Victory! You have 7 different species') : t('result.species', { defaultValue: '{player} wins with 7 different species', player })}</>
  if (collection.hasFamilies) return <>{isMine ? t('result.families.you', 'Victory! You have 2 species of 3 birds') : t('result.families', { defaultValue: '{player} wins with 2 species of 3 birds', player })}</>
  return <>{isMine ? t('result.birds.you', { defaultValue: 'No more cards: you win with {birds} birds!', birds: collection.birds }) : t('result.birds', { defaultValue: 'No more cards: {player} wins with {birds} birds', player, birds: collection.birds })}</>
}
