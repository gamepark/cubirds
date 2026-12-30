import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { useTranslation } from 'react-i18next'
import { useSpeciesToLay } from '../hand/selection'
import { getSpeciesName } from '../species/speciesNames'
import { useTurn } from './useTurn'

export const LayBirdsHeader = () => {
  const { t } = useTranslation()
  const { rules, me, player, isMine } = useTurn()
  const species = useSpeciesToLay()
  if (!isMine || !rules) return <>{t('header.lay.player', { defaultValue: '{player} lays birds', player })}</>
  if (species === undefined) return <>{t('header.lay.you', 'Choose a species in your hand')}</>
  const count = new HandHelper(rules, me!).counts[species] ?? 0
  return <>{t('header.lay.where', { defaultValue: '{species} ×{count}: at the end of which row?', species: getSpeciesName(t, species), count })}</>
}
