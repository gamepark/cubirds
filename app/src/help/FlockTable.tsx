import { css } from '@emotion/react'
import { Species, SpeciesDescriptions } from '@gamepark/cubirds/material/Species'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { cloud, displayFont, orange, orangeDark } from '../theme/colors'

/** The 2 flocks of a species, in the orange frame of the rulebook */
export const FlockTable: FC<{ species: Species }> = ({ species }) => {
  const { t } = useTranslation()
  const { smallFlock, bigFlock } = SpeciesDescriptions[species]
  const flocks = [
    { name: t('flock.small', 'Small flock'), birds: smallFlock, gain: 1 },
    { name: t('flock.big', 'Big flock'), birds: bigFlock, gain: 2 }
  ]
  return (
    <div css={tableCss}>
      {flocks.map(({ name, birds, gain }) => (
        <div key={gain}>
          <span>{name}</span>
          <b>{birds}</b>
          <small>{t('flock.gain', { defaultValue: '{gain, plural, one {# bird kept} other {# birds kept}}', gain })}</small>
        </div>
      ))}
    </div>
  )
}

const tableCss = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.6em;
  margin: 0.8em 0;

  > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.4em 0.6em 0.5em;
    border-radius: 0.8em;
    background: linear-gradient(${orange}, ${orangeDark});
    color: ${cloud};
    font-weight: 600;
    line-height: 1.2;
  }

  b {
    font: ${displayFont};
    font-size: 2em;
    line-height: 1.1;
  }
`
