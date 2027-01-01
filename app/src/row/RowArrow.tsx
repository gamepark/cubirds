import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CarouselArrowProps, useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { CountArrow } from '../carousel/CountArrow'
import { getHiddenRanks } from '../carousel/strip'
import { useSpeciesToLay } from '../hand/selection'
import { useTableLayout } from '../locators/useTableLayout'
import { getRowStrip } from './rowPages'

/** The arrow of a row, beside the place where the birds can be laid */
export const createRowArrow = (row: number): FC<CarouselArrowProps> => {
  const RowArrow: FC<CarouselArrowProps> = ({ side, page, showPage }) => {
    const { t } = useTranslation()
    const rules = useRules<CuBirdsRules>()
    const { rowEnd } = useTableLayout()
    const isLaying = useSpeciesToLay() !== undefined
    const strip = rules && getRowStrip(rules, row)
    if (!strip) return null
    return (
      <CountArrow
        side={side}
        count={getHiddenRanks(strip, side, page).length}
        label={t('row.others', 'Other birds of the row')}
        inset={isLaying ? rowEnd : 0}
        onClick={showPage}
      />
    )
  }
  return RowArrow
}
