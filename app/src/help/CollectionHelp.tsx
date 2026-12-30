import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper, familiesToWin, familySize, speciesToWin } from '@gamepark/cubirds/helpers/CollectionHelper'
import { getBirdCard } from '@gamepark/cubirds/material/BirdCard'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { PlayMoveButton, usePlayerName, useRules } from '@gamepark/react-game'
import { getEnumValues } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getSpeciesName } from '../species/speciesNames'
import { SpeciesCount } from '../panels/SpeciesCount'
import { cloud, displayFont, grassDark, mist, navy } from '../theme/colors'
import { HelpPage } from './HelpPage'
import { openCardHelp } from './openHelp'

/** What a player has collected, and the 2 ways to win. A click on a species opens its help */
export const CollectionHelp: FC<{ player: PlayerId }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const name = usePlayerName(player)
  if (!rules) return null
  const collection = new CollectionHelper(rules, player)
  const goals = [
    { value: collection.species.length, max: speciesToWin, text: t('goal.species', 'different species') },
    { value: collection.families.length, max: familiesToWin, text: t('goal.families', { defaultValue: 'species with at least {size} birds', size: familySize }) }
  ]
  return (
    <HelpPage title={t('collection.title', { defaultValue: 'Collection of {player}', player: name })}>
      <div css={gridCss}>
        {getEnumValues(Species).map((species) => (
          <PlayMoveButton key={species} move={openCardHelp(getBirdCard(species, 1))} transient css={speciesCss}>
            <SpeciesCount species={species} count={collection.count(species)} size={3.4} />
            {getSpeciesName(t, species)}
          </PlayMoveButton>
        ))}
      </div>
      <p>{t('goal.intro', 'The first player who has one or the other at the end of their turn wins:')}</p>
      {goals.map(({ value, max, text }) => (
        <div key={max} css={[goalCss, value >= max && reachedCss]}>
          <b>
            {value}/{max}
          </b>
          {text}
        </div>
      ))}
    </HelpPage>
  )
}

const gridCss = css`
  display: grid;
  grid-template-columns: repeat(4, 6.3em);
  justify-content: center;
  gap: 0.5em;
  margin-bottom: 0.9em;

  @media (orientation: portrait) {
    grid-template-columns: repeat(4, 1fr);
  }
`

const speciesCss = css`
  && {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25em;
    padding: 0.4em 0.1em;
    border: none;
    border-radius: 0.8em;
    background: none;
    box-shadow: none;
    color: ${navy};
    font-size: 0.85em;
    font-weight: 500;
    line-height: 1.1;
    text-shadow: none;
    cursor: pointer;

    &:hover {
      background: ${mist};
    }
  }
`

const goalCss = css`
  display: flex;
  align-items: center;
  gap: 0.6em;
  margin-top: 0.35em;
  padding: 0.3em 0.8em;
  border-radius: 0.8em;
  background: ${mist};
  font-weight: 500;

  > b {
    font: ${displayFont};
    font-size: 1.35em;
  }
`

const reachedCss = css`
  background: ${grassDark};
  color: ${cloud};
`
