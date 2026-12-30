import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { SpeciesDescriptions } from '@gamepark/cubirds/material/Species'
import { useRules } from '@gamepark/react-game'
import { countBy } from 'es-toolkit'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { displayFont, mist, muted } from '../theme/colors'
import { HelpPage } from './HelpPage'

/** The discarded birds, by species: their order does not matter */
export const DiscardPileHelp: FC = () => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  if (!rules) return null
  const cards = rules.material(MaterialType.BirdCard).location(LocationType.DiscardPile).getItems<BirdCard>()
  const counts = countBy(cards, (card) => getSpecies(card.id))
  return (
    <HelpPage title={t('pile.discard.title', 'Discard pile')}>
      <p>{cards.length ? t('pile.discard.text', 'It is shuffled to form a new draw pile when there is no card left to draw.') : t('pile.empty', 'No card here for now.')}</p>
      <div css={listCss}>
        {Object.entries(counts).map(([species, count]) => (
          <span key={species}>
            <SpeciesIcon species={Number(species)} />
            <b>{count}</b>
            <small>/{SpeciesDescriptions[Number(species) as keyof typeof SpeciesDescriptions].count}</small>
          </span>
        ))}
      </div>
    </HelpPage>
  )
}

const listCss = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(5.2em, 1fr));
  gap: 0.6em;

  > span {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.3em;
    border-radius: 0.8em;
    background: ${mist};
  }

  img {
    font-size: 2.4em;
  }

  b {
    margin-left: 0.2em;
    font: ${displayFont};
    font-size: 1.3em;
  }

  small {
    color: ${muted};
  }
`
