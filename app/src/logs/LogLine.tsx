import { css } from '@emotion/react'
import { Species } from '@gamepark/cubirds/material/Species'
import { FC, PropsWithChildren } from 'react'
import { SpeciesIcon } from '../species/SpeciesIcon'

/** A sentence, with the birds in it */
export const LogLine: FC<PropsWithChildren> = ({ children }) => <div css={lineCss}>{children}</div>

/** How many birds of a species */
export const Birds: FC<{ species: Species; count: number }> = ({ species, count }) => (
  <span css={birdsCss}>
    <b>{count}</b>
    <SpeciesIcon species={species} />
  </span>
)

const lineCss = css`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.05em 0.35em;
  padding: 0.15em 0.7em 0.15em 0;
`

const birdsCss = css`
  display: inline-flex;
  align-items: center;
  gap: 0.12em;

  > img {
    font-size: 1.5em;
  }
`
