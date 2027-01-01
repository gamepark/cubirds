import { css } from '@emotion/react'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons/faChevronLeft'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC } from 'react'
import { cloud, displayFont, navy, orangeDark, shadow } from '../theme/colors'

/** From the center of the arrow to the edge of the table, in em */
const edge = 2.2

type Props = {
  side: 'left' | 'right'
  /** How many cards are hidden on this side */
  count: number
  label: string
  /** More room up to the edge of the table, in em */
  inset?: number
  /** There is something to do there */
  isActive?: boolean
  onClick: () => void
}

/** On a side of a line of cards that is too long: the other cards, and how many there are */
export const CountArrow: FC<Props> = ({ side, count, label, inset = 0, isActive, onClick }) => (
  <div style={{ transform: `translateX(${(edge + inset) * (side === 'left' ? 1 : -1)}em)` }}>
    <button css={[buttonCss, isActive && activeCss]} onClick={onClick} aria-label={label}>
      <FontAwesomeIcon icon={side === 'left' ? faChevronLeft : faChevronRight} />
      {count > 0 && <b>{count}</b>}
    </button>
  </div>
)

const buttonCss = css`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.1em;
  width: 2.6em;
  height: 3.6em;
  padding: 0;
  border: none;
  border-radius: 0.8em;
  background: ${navy};
  box-shadow: 0 0.15em 0.5em ${shadow};
  color: ${cloud};
  font-size: 1.7em;
  cursor: pointer;

  > b {
    font: ${displayFont};
    line-height: 1;
  }

  /* A finger needs more */
  &::after {
    content: '';
    position: absolute;
    inset: -0.8em -0.4em;
  }
`

const activeCss = css`
  background: ${orangeDark};
`
