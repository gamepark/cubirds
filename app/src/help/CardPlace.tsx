import { css } from '@emotion/react'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { usePlayerId, usePlayerName } from '@gamepark/react-game'
import { Location } from '@gamepark/rules-api'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { mist } from '../theme/colors'

/** Where the card is on the table. Nothing for a species opened from another help: it is not a card of the table */
export const CardPlace: FC<{ location?: Partial<Location<PlayerId, LocationType>> }> = ({ location }) => {
  const { t } = useTranslation()
  const isMine = usePlayerId<PlayerId>() === location?.player
  const player = usePlayerName(location?.player)
  const getText = () => {
    switch (location?.type) {
      case LocationType.Row:
        return t('place.row', { defaultValue: 'This bird is in row {row}, at the center of the table.', row: location.id })
      case LocationType.Hand:
        return isMine ? t('place.hand.you', 'This bird is in your hand.') : t('place.hand.player', { defaultValue: 'This bird is in the hand of {player}.', player })
      case LocationType.Flock:
        return isMine ? t('place.flock.you', 'This bird is in your flock.') : t('place.flock.player', { defaultValue: 'This bird is in the flock of {player}.', player })
      case LocationType.Collection:
        return isMine
          ? t('place.collection.you', 'This bird is in your collection.')
          : t('place.collection.player', { defaultValue: 'This bird is in the collection of {player}.', player })
      case LocationType.DiscardPile:
        return t('place.discard', 'This bird is in the discard pile.')
      case LocationType.DrawPile:
        return t('place.draw', 'This bird is in the draw pile.')
      default:
        return undefined
    }
  }
  const text = getText()
  return text ? <p css={placeCss}>{text}</p> : null
}

const placeCss = css`
  && {
    margin-bottom: 0.7em;
    padding: 0.3em 0.8em;
    border-radius: 0.8em;
    background: ${mist};
    font-weight: 600;
    line-height: 1.25;
  }
`
