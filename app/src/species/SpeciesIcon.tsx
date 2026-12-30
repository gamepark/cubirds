import { css } from '@emotion/react'
import { Species } from '@gamepark/cubirds/material/Species'
import { CSSProperties, FC } from 'react'
import { useTranslation } from 'react-i18next'
import { getSpeciesName } from './speciesNames'
import { speciesImages } from './speciesImages'

/** The bird on its cloud, as in the corner of its cards. Its size is 1em */
export const SpeciesIcon: FC<{ species: Species; className?: string; style?: CSSProperties }> = ({ species, className, style }) => {
  const { t } = useTranslation()
  return <img src={speciesImages[species]} alt={getSpeciesName(t, species)} css={iconCss} className={className} style={style} draggable={false} />
}

const iconCss = css`
  && {
    position: static;
    flex-shrink: 0;
    width: 1em;
    height: 1em;
    object-fit: contain;
    vertical-align: middle;
  }
`
