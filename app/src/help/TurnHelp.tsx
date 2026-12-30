import { css } from '@emotion/react'
import { FC } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { displayFont, orangeDark } from '../theme/colors'
import { HelpPage } from './HelpPage'

/** The steps of a turn, with their names in the rulebook */
export const TurnHelp: FC = () => {
  const { t } = useTranslation()
  return (
    <HelpPage title={t('turn.title', 'A turn')} css={pageCss}>
      <ol>
        <li>
          <Trans i18nKey="turn.lay" defaults="<b>Lay all the birds of a species</b>, at the left or right end of a row." components={{ b: <b /> }} />
        </li>
        <li>
          <Trans
            i18nKey="turn.take"
            defaults="<b>Take the surrounded birds</b>: those between the birds laid and the closest bird of the same species. If a single species is left, the row is completed from the draw pile."
            components={{ b: <b /> }}
          />
        </li>
        <li>
          <Trans i18nKey="turn.draw" defaults="<b>If no bird is surrounded</b>, 2 cards may be drawn." components={{ b: <b /> }} />
        </li>
        <li>
          <Trans
            i18nKey="turn.flock"
            defaults="<b>A single flock</b> may be completed: a small one adds 1 bird to the collection, a big one 2."
            components={{ b: <b /> }}
          />
        </li>
      </ol>
      <p>{t('turn.round', 'As soon as a player has no card left, the round ends: the others discard their hand and 8 new cards are dealt to each player.')}</p>
      <p>
        <Trans i18nKey="turn.win" defaults="<b>Victory</b>: 7 different species, or 2 species with at least 3 birds each." components={{ b: <b /> }} />
      </p>
      <p>
        <Trans
          i18nKey="turn.out"
          defaults="<b>If there are not enough cards</b> for a new round, the player with the most birds in their collection wins."
          components={{ b: <b /> }}
        />
      </p>
    </HelpPage>
  )
}

const pageCss = css`
  ol {
    margin: 0 0 0.9em;
    padding: 0;
    list-style: none;
    counter-reset: step;
  }

  li {
    position: relative;
    margin-bottom: 0.6em;
    padding-left: 2em;
    counter-increment: step;

    &::before {
      content: counter(step);
      position: absolute;
      left: 0.2em;
      top: 0;
      color: ${orangeDark};
      font: ${displayFont};
      font-size: 1.6em;
      line-height: 0.95;
    }
  }
`
