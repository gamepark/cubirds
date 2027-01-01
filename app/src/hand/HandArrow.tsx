import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { getFlockGain } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { RuleId } from '@gamepark/cubirds/rules/RuleId'
import { CarouselArrowProps, usePlayerId, useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { CountArrow } from '../carousel/CountArrow'
import { getHiddenRanks } from '../carousel/strip'
import { useTableLayout } from '../locators/useTableLayout'
import { getHandGroups, getHandStrip } from './handPlaces'

/** From the center of the button of a flock to its ends, in em */
const flockButtonHalf = 6.6

/** The arrow of my hand. It is orange when a flock is possible on its side: its button is not entirely on the screen */
export const HandArrow: FC<CarouselArrowProps> = ({ side, page, showPage }) => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const me = usePlayerId<PlayerId>()
  const layout = useTableLayout()
  if (!rules || me === undefined) return null
  const groups = getHandGroups(rules, me, layout)
  const strip = getHandStrip(groups, layout)
  if (!strip) return null
  const isChoosingFlock = rules.game.rule?.id === RuleId.CompleteFlock && rules.isTurnToPlay(me)
  const flocks = isChoosingFlock
    ? groups
        .filter(({ species, indexes }) => getFlockGain(species, indexes.length) > 0)
        .flatMap(({ center }) => [center - flockButtonHalf, center + flockButtonHalf])
    : []
  return (
    <CountArrow
      side={side}
      count={getHiddenRanks(strip, side, page).length}
      label={t('hand.others', 'Other birds of your hand')}
      isActive={getHiddenRanks({ ...strip, places: flocks }, side, page).length > 0}
      onClick={showPage}
    />
  )
}
