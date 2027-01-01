import { css } from '@emotion/react'
import { PlayMoveButton } from '@gamepark/react-game'
import { FC } from 'react'
import { layers } from '../locators/layers'
import { TableLayout } from '../locators/TableLayout'
import { useTableLayout } from '../locators/useTableLayout'
import { cloudButton } from '../theme/buttonCss'
import { landscapePhone, portrait } from '../theme/media'
import { useActions } from './useActions'

/** Always beside my hand, where nothing is covered: the header only has a sentence, that can be long in some languages */
export const ActionButtons: FC = () => {
  const layout = useTableLayout()
  const actions = useActions()
  if (!actions.length) return null
  return (
    <div css={getPlaceCss(layout)}>
      {actions.map(({ move, label, isMain, auto }) => (
        <PlayMoveButton key={label} move={move} auto={auto} css={[!isMain && cloudButton, buttonCss, auto && countdownCss]}>
          {label}
        </PlayMoveButton>
      ))}
    </div>
  )
}

const getPlaceCss = ({ table, actions }: TableLayout) => css`
  position: absolute;
  left: ${actions.x}em;
  top: ${actions.y - table.yMin}em;
  width: ${actions.width}em;
  height: ${actions.height}em;
  /* As wide as the longest text */
  display: grid;
  justify-content: center;
  align-content: center;
  gap: 1.5em;
  pointer-events: none;
  transform: translateZ(${layers.label}em);
`

const buttonCss = css`
  position: relative;
  font-size: 2.8em;
  padding: 0.55em 1.1em;
  line-height: 1.1;
  pointer-events: auto;

  /* A finger needs more */
  &::before {
    content: '';
    position: absolute;
    inset: -0.55em 0;
  }

  ${portrait} {
    font-size: 2.1em;
  }

  /* The areas meet between the buttons, and go further around them */
  ${landscapePhone} {
    &::before {
      inset: -0.27em 0;
    }

    &:last-of-type::before {
      inset: -0.5em 0 -1em;
    }

    &:first-of-type::before {
      top: -1.7em;
    }
  }
`

/** The framework writes the seconds left at the end of the button: with the same margin as the text on the other side */
const countdownCss = css`
  padding-right: 2.2em;

  &&::after {
    right: 1.1em;
  }
`
