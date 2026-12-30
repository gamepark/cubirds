import { Species } from '@gamepark/cubirds/material/Species'
import { FC } from 'react'
import { Trans } from 'react-i18next'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { TutorialTextName, tutorialTexts } from './tutorialTexts'

export const TutorialText: FC<{ name: TutorialTextName }> = ({ name }) => (
  <Trans i18nKey={`tuto.${name}`} defaults={tutorialTexts[name]} components={components} />
)

const iconSize = { fontSize: '1.5em' }

const components = {
  strong: <strong />,
  robin: <SpeciesIcon species={Species.Robin} style={iconSize} />,
  parrot: <SpeciesIcon species={Species.Parrot} style={iconSize} />,
  toucan: <SpeciesIcon species={Species.Toucan} style={iconSize} />,
  magpie: <SpeciesIcon species={Species.Magpie} style={iconSize} />,
  owl: <SpeciesIcon species={Species.Owl} style={iconSize} />,
  duck: <SpeciesIcon species={Species.Duck} style={iconSize} />
}
