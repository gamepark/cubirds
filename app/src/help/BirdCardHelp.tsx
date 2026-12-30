import { css } from '@emotion/react'
import { BirdCard, getSpecies } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { SpeciesDescriptions } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { MaterialHelpProps } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { getSpeciesName } from '../species/speciesNames'
import { CardPlace } from './CardPlace'
import { FlockTable } from './FlockTable'
import { HelpPage } from './HelpPage'

export const BirdCardHelp: FC<MaterialHelpProps<PlayerId, MaterialType, LocationType>> = ({ item }) => {
  const { t } = useTranslation()
  if (item.id === undefined) return <HelpPage title={t('card.back', 'Bird')} />
  const species = getSpecies(item.id as BirdCard)
  const title = (
    <>
      <SpeciesIcon species={species} css={iconCss} />
      {getSpeciesName(t, species)}
    </>
  )
  return (
    <HelpPage title={title}>
      <CardPlace location={item.location} />
      <p>{t('card.count', { defaultValue: '{count} cards of this species in the game.', count: SpeciesDescriptions[species].count })}</p>
      <FlockTable species={species} />
      <p>{t('card.flock', 'A flock takes all the birds of the species in the hand. The others are discarded.')}</p>
    </HelpPage>
  )
}

const iconCss = css`
  margin-right: 0.3em;
  font-size: 1.25em;
`
