import { css } from '@emotion/react'
import { BirdCard, getBirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { PlayMoveButton, usePlayerName } from '@gamepark/react-game'
import { countBy } from 'es-toolkit'
import { FC, PropsWithChildren } from 'react'
import { useTranslation } from 'react-i18next'
import { openCardHelp } from '../help/openHelp'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { getSpeciesName } from '../species/speciesNames'
import { displayFont, getPlayerColor } from '../theme/colors'

/** A sentence, with the birds in it */
export const LogLine: FC<PropsWithChildren> = ({ children }) => <div css={lineCss}>{children}</div>

/** The name of a player, in their color */
export const LogPlayer: FC<{ player: PlayerId }> = ({ player }) => <b style={{ color: getPlayerColor(player) }}>{usePlayerName(player)}</b>

/** How many birds of a species. A click opens their help */
export const Birds: FC<{ species: Species; count: number }> = ({ species, count }) => {
  const { t } = useTranslation()
  const name = getSpeciesName(t, species)
  return (
    <PlayMoveButton move={openCardHelp(getBirdCard(species, 1))} transient css={birdsCss} title={name} aria-label={`${count} ${name}`}>
      <b>{count}</b>
      <SpeciesIcon species={species} />
    </PlayMoveButton>
  )
}

/** Some cards, by species */
export const BirdsBySpecies: FC<{ cards: BirdCard[] }> = ({ cards }) => (
  <>
    {Object.entries(countBy(cards, getSpecies)).map(([species, count]) => (
      <Birds key={species} species={Number(species)} count={count} />
    ))}
  </>
)

const lineCss = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.1em 0.35em;
  padding-right: 0.6em;
`

const birdsCss = css`
  && {
    display: inline-flex;
    align-items: center;
    gap: 0.15em;
    padding: 0;
    border: none;
    border-radius: 0.4em;
    background: none;
    box-shadow: none;
    color: inherit;
    font-size: 1em;
    text-decoration: none;
    text-shadow: none;
    cursor: pointer;
  }

  > b {
    font: ${displayFont};
    font-size: 1.2em;
  }

  > img {
    font-size: 1.9em;
  }
`
