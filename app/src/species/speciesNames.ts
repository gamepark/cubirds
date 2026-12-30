import { Species } from '@gamepark/cubirds/material/Species'
import { TFunction } from 'i18next'

const names: Record<Species, string> = {
  [Species.PinkFlamingo]: 'Pink flamingo',
  [Species.Owl]: 'Owl',
  [Species.Toucan]: 'Toucan',
  [Species.Duck]: 'Duck',
  [Species.Parrot]: 'Parrot',
  [Species.Magpie]: 'Magpie',
  [Species.ReedWarbler]: 'Reed warbler',
  [Species.Robin]: 'Robin'
}

export const getSpeciesName = (t: TFunction, species: Species) => t(`species.${species}`, names[species])
