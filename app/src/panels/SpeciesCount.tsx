import { css, keyframes } from '@emotion/react'
import { familySize } from '@gamepark/cubirds/helpers/CollectionHelper'
import { Species } from '@gamepark/cubirds/material/Species'
import { FC } from 'react'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { cloud, grassDark, navy, orangeDark } from '../theme/colors'
import { useGain } from './useGain'

/** A species of a collection: faded without any bird, orange from 3 birds. A small one does not count a bird alone */
export const SpeciesCount: FC<{ species: Species; count: number; size: number; isSmall?: boolean }> = ({ species, count, size, isSmall }) => {
  const { gain, id } = useGain(count)
  return (
    <span css={cellCss} style={{ fontSize: `${size}em` }}>
      <SpeciesIcon species={species} css={!count && absentCss} />
      {count > (isSmall ? 1 : 0) && (
        <b key={id} css={[countCss, isSmall && smallCountCss, count >= familySize && familyCss, gain > 0 && popCss]}>
          {count}
        </b>
      )}
    </span>
  )
}

const cellCss = css`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 1.12em;
`

const absentCss = css`
  opacity: 0.32;
  filter: grayscale(1);
`

const countCss = css`
  position: absolute;
  right: 0;
  bottom: -0.1em;
  min-width: 1.35em;
  border: 0.12em solid ${cloud};
  border-radius: 1em;
  background: ${navy};
  color: ${cloud};
  font-size: 0.42em;
  line-height: 1.35;
  text-align: center;
`

/** In the corner of the bird, that stays visible */
const smallCountCss = css`
  right: -0.2em;
  bottom: -0.25em;
  font-size: 0.38em;
`

const familyCss = css`
  background: ${orangeDark};
`

const pop = keyframes`
  15% { transform: scale(2.1); background: ${grassDark}; }
  70% { transform: scale(1.6); background: ${grassDark}; }
`

/** Over the birds beside it while it is big */
const popCss = css`
  z-index: 1;
  animation: ${pop} 1.6s ease-out;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`
