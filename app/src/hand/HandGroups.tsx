import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { getFlockGain, Species, SpeciesDescriptions } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { layoutTransition, PlayMoveButton, useAnimations, useDraggedItem, useLegalMoves, usePlayerId, useRules } from '@gamepark/react-game'
import { isMoveItemsAtOnce, MaterialMove, MoveItemsAtOnce } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { layers } from '../locators/layers'
import { useTableLayout } from '../locators/useTableLayout'
import { cardRatio } from '../material/cardSize'
import { getSpeciesName } from '../species/speciesNames'
import { cloud, displayFont, grassDark, navy, softShadow } from '../theme/colors'
import { landscapePhone } from '../theme/media'
import { useDimmed } from '../tutorial/useDimmed'
import { getHandGroups } from './handPlaces'
import { handLocator } from '../locators/HandLocator'
import { getSelectedSpecies } from './selection'
import { useNextHand } from './useNextHand'

type Move = MaterialMove<PlayerId, MaterialType, LocationType>

/** Over each species of my hand: how many birds I have and how many make a flock, or the button of the flock */
export const HandGroups: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const me = usePlayerId<PlayerId>()
  const layout = useTableLayout()
  const dragged = useDraggedItem()
  const isMoving = useAnimations().length > 0
  const next = useNextHand(rules, me)
  const dimmed = useDimmed('myHand')
  const flocks = useLegalMoves<Move>(
    (move): move is MoveItemsAtOnce<PlayerId, MaterialType, LocationType> => isMoveItemsAtOnce(move) && move.location.type === LocationType.Flock
  )
  if (!rules || me === undefined || dragged || rules.isOver()) return null
  const cards = rules.material(MaterialType.BirdCard)
  const selected = getSelectedSpecies(rules)
  const getFlock = (species: Species) => flocks.find((move) => isMoveItemsAtOnce(move) && getSpecies(cards.getItem<BirdCard>(move.indexes[0]).id) === species)
  // The groups slide with the cards, when the hand is seen page by page
  const page = handLocator.getCarouselCssVariable({ type: LocationType.Hand, player: me })
  const slide = `translateX(${next ? `var(${page}-next, var(${page}, 0em))` : `var(${page}, 0em)`}) translateZ(${layers.hand + 6}em)`
  const nextGroups = next && getHandGroups(next.rules, me, layout)
  return getHandGroups(rules, me, layout).map((group) => {
    const { species } = group
    const count = group.indexes.length
    // The counters go with the birds, and leave with the last one
    const place = nextGroups ? nextGroups.find((group) => group.species === species) : group
    if (!place) return null
    const { first, center, card } = place
    const flock = getFlock(species)
    const gain = getFlockGain(species, count)
    const { smallFlock, bigFlock } = SpeciesDescriptions[species]
    const top = layout.hand.y + layout.hand.height / 2 - card / cardRatio / 2 - (species === selected ? layout.handRise : 0)
    const style = { left: `${center}em`, top: `${top - layout.table.yMin}em`, transform: slide, ...(next && { transitionDuration: `${next.duration}s` }) }
    if (flock && !isMoving) {
      // In a large hand, the cards are smaller: the whole name would cover the neighbours
      const isShort = 2 * (center - first) + card < (layout.isPortrait ? 13.5 : 16.5)
      return (
        <div key={species} css={placeCss} style={style}>
          <PlayMoveButton
            move={flock}
            css={flockButtonCss}
            style={{ fontSize: `${layout.isPortrait ? 2 : 2.5}em`, marginBottom: '0.25em' }}
            aria-label={t('flock.button.label', { defaultValue: 'Flock: {species}', species: getSpeciesName(t, species) })}
          >
            {isShort ? `+${gain}` : t('flock.button', { defaultValue: 'Flock +{gain}', gain })}
          </PlayMoveButton>
        </div>
      )
    }
    return (
      <div key={species} css={placeCss} style={style}>
        <span css={[countCss, gain > 0 && readyCss, dimmed]} style={{ fontSize: `${layout.isPortrait ? 1.9 : 2}em` }}>
          <b>{count}</b>
          <small>/{gain ? bigFlock : smallFlock}</small>
        </span>
      </div>
    )
  })
}

/** Above the cards, never on them */
const placeCss = css`
  position: absolute;
  display: flex;
  justify-content: center;
  width: 0;
  height: 0;
  align-items: flex-end;
  transition: ${layoutTransition(['transform', 'left', 'top'])};
  white-space: nowrap;
`

/** A finger needs more, but not over the cards */
const flockButtonCss = css`
  position: relative;

  &::before {
    content: '';
    position: absolute;
    inset: -1.15em 0 0;
  }

  ${landscapePhone} {
    &::before {
      inset: -2.6em 0 0;
    }
  }
`

const countCss = css`
  margin-bottom: 0.2em;
  padding: 0.05em 0.55em;
  border-radius: 1em;
  background: ${navy};
  box-shadow: 0 0.15em 0.4em ${softShadow};
  color: ${cloud};
  pointer-events: none;

  > b {
    font: ${displayFont};
    font-size: 1.15em;
  }

  > small {
    font-weight: 600;
    opacity: 0.85;
  }
`

const readyCss = css`
  background: ${grassDark};
`
