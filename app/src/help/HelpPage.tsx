import { css } from '@emotion/react'
import { DialogTitle } from '@gamepark/react-game'
import { FC, PropsWithChildren, ReactNode } from 'react'

/** The title goes in the header of the window, and stays there while the content scrolls */
export const HelpPage: FC<PropsWithChildren<{ title: ReactNode; className?: string }>> = ({ title, className, children }) => (
  <div css={pageCss} className={className}>
    <DialogTitle>{title}</DialogTitle>
    {children}
  </div>
)

const pageCss = css`
  max-width: 27em;
  line-height: 1.4;

  p {
    margin: 0 0 0.7em;
  }
`
