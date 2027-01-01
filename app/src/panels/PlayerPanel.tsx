import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper, familiesToWin, familySize, speciesToWin } from '@gamepark/cubirds/helpers/CollectionHelper'
import { HandHelper } from '@gamepark/cubirds/helpers/HandHelper'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { Avatar, blinkOnRunningTimeout, PlayerTimer, PlayMoveButton, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import { openCollectionHelp } from '../help/openHelp'
import back from '../images/cards/back.jpg'
import { getPlayerPanel } from '../locators/getPlayerPanel'
import { layers } from '../locators/layers'
import { useTableLayout } from '../locators/useTableLayout'
import { cardRadius, cardRatio } from '../material/cardSize'
import { displayFont, getPlayerColor, hoverShade, muted, navy } from '../theme/colors'
import { activeFrameCss, activeTabCss, frameCss, tabCss } from '../theme/frameCss'
import { getPanelPart } from '../tutorial/tutorialFocus'
import { useDimmed } from '../tutorial/useDimmed'
import { getChatBubble } from './getChatBubble'
import { getHandIcon, handCountWidth, handIconGap } from './handIcon'
import { SpeciesCount } from './SpeciesCount'
import { getShownSpecies, getSpeciesGrid, isCompactPanel } from './speciesPlace'

/** A player and their collection, in a frame of the rulebook: their species, and how far they are from each of the 2 ways to win */
export const PlayerPanel: FC<{ player: PlayerId }> = ({ player }) => {
  const { t } = useTranslation()
  const rules = useRules<CuBirdsRules>()
  const me = usePlayerId<PlayerId>()
  const name = usePlayerName(player)
  const layout = useTableLayout()
  const dimmed = useDimmed(getPanelPart(player))
  if (!rules) return null
  const { isPortrait } = layout
  const avatarSize = isPortrait ? 2.6 : 6
  const rect = getPlayerPanel(rules.players, player, me)
  const collection = new CollectionHelper(rules, player)
  const cards = new HandHelper(rules, player).cards.length
  const handIcon = getHandIcon(rect, layout)
  // The tutorial has its own turns: the player reads during the turn of the opponent
  const isActive = rules.game.rule?.player === player
  const players = rules.players.length
  const isCompact = isCompactPanel(players, layout)
  const shown = getShownSpecies(collection, players, layout)
  const { top, side, columns, cellHeight, icon } = getSpeciesGrid(rect, shown, players, layout)
  return (
    <div css={[panelCss, dimmed]} style={{ left: `${rect.x}em`, top: `${rect.y - layout.table.yMin}em`, width: `${rect.width}em`, height: `${rect.height}em` }}>
      <div css={[tabCss, isPortrait ? wideTabCss : nameTabCss, isActive && activeTabCss]}>
        <span css={nameCss}>{name}</span>
        {isActive && !isPortrait && <PlayerTimer playerId={player} customStyle={[blinkOnRunningTimeout]} css={timerCss} />}
      </div>
      <div css={[frameCss, isPortrait ? portraitFrameCss : landscapeFrameCss, isActive && activeFrameCss]} />
      <Avatar
        playerId={player}
        css={[avatarCss(getPlayerColor(player)), isPortrait ? portraitAvatarCss : landscapeAvatarCss]}
        style={{ fontSize: `${avatarSize}em` }}
        speechBubbleProps={getChatBubble(avatarSize, rect, layout)}
      />
      {!isPortrait && (
        <div css={countsCss}>
          {/* The hand is placed on its own: only its room is kept here */}
          <span style={{ width: `${(handIcon.width + handIconGap + handCountWidth) / 1.8}em` }} />
          <span>
            <b>{collection.species.length}</b>/{speciesToWin} <small>{t('panel.species', 'species')}</small>
          </span>
          <span>
            <b>{collection.families.length}</b>/{familiesToWin} <small>{t('panel.families', { defaultValue: 'trios', size: familySize })}</small>
          </span>
        </div>
      )}
      <img
        src={back}
        alt={t('panel.hand', 'Cards in hand')}
        css={handIconCss}
        style={{
          left: `${handIcon.x - handIcon.width / 2}em`,
          top: `${handIcon.y - handIcon.height / 2}em`,
          width: `${handIcon.width}em`,
          height: `${handIcon.height}em`
        }}
      />
      <b
        css={[handCountCss, { fontSize: isPortrait ? '2em' : '2.25em' }]}
        style={{ left: `${(handIcon.x + handIcon.width / 2 + handIconGap) / (isPortrait ? 2 : 2.25)}em`, top: `${handIcon.y / (isPortrait ? 2 : 2.25)}em` }}
      >
        {cards}
      </b>
      <div
        css={gridCss}
        style={{
          top: `${top}em`,
          left: `${side}em`,
          right: `${side}em`,
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridAutoRows: `${cellHeight}em`
        }}
      >
        {shown.map((species) => (
          <SpeciesCount key={species} species={species} count={collection.count(species)} size={icon} isSmall={isCompact} />
        ))}
      </div>
      <PlayMoveButton
        move={openCollectionHelp(player)}
        transient
        css={buttonCss}
        aria-label={t('panel.open', { defaultValue: 'Collection of {player}', player: name })}
      />
    </div>
  )
}

const panelCss = css`
  position: absolute;
  color: ${navy};
  transform: translateZ(${layers.panel}em);

  /* What the player writes in the chat is over the other panels and the cards */
  &:has(p) {
    transform: translateZ(${layers.chat}em);
  }
`

/** The tab grows with the name, up to the edge of the frame */
const nameTabCss = css`
  left: 4em;
  display: flex;
  align-items: baseline;
  gap: 0.6em;
  min-width: 5em;
  max-width: calc(100% - 5em);
  height: 1.6em;
  padding: 0 0.9em;
  border-radius: 0.4em 0.4em 0 0;
  font-size: 1.8em;
  line-height: 1.5;
`

const wideTabCss = css`
  left: 0.6em;
  right: 0.6em;
  height: 1.6em;
  padding: 0 0.3em;
  border-radius: 0.5em 0.5em 0 0;
  font-size: 1.5em;
  line-height: 1.45;
`

const nameCss = css`
  display: block;
  min-width: 0;
  overflow: hidden;
  font-weight: 600;
  text-overflow: ellipsis;
`

const landscapeFrameCss = css`
  inset: 2.5em 0 0;
  border-width: 0.55em;
  border-radius: 1.8em;
`

const portraitFrameCss = css`
  inset: 2em 0 0;
  border-width: 0.36em;
  border-radius: 1.3em;
`

const avatarCss = (color: string) => css`
  position: absolute;
  width: 1em;
  height: 1em;
  border-radius: 50%;
  box-shadow: 0 0 0 0.07em ${color};
`

const landscapeAvatarCss = css`
  left: 0.17em;
  top: 0.08em;
`

const portraitAvatarCss = css`
  left: 0.38em;
  top: 1.05em;
`

const timerCss = css`
  font-size: 0.85em;
`

const countsCss = css`
  position: absolute;
  left: 4.7em;
  right: 0.9em;
  top: 2.05em;
  height: 1.4em;
  font-size: 1.8em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  line-height: 1;
  white-space: nowrap;

  b {
    font: ${displayFont};
    font-size: 1.25em;
  }

  small {
    color: ${muted};
    font-size: 0.9em;
    font-weight: 500;
  }
`

/** The corners of a card at this size: the birds that come from there leave no trace */
const handIconCss = css`
  position: absolute;
  border-radius: ${cardRadius}% / ${cardRadius * cardRatio}%;
`

const handCountCss = css`
  position: absolute;
  font: ${displayFont};
  line-height: 1;
  transform: translateY(-50%);
`

const gridCss = css`
  position: absolute;
  display: grid;
  align-items: center;
`

/** The whole panel opens the collection */
const buttonCss = css`
  && {
    position: absolute;
    inset: 0;
    padding: 0;
    border: none;
    border-radius: 1.8em;
    background: none;
    box-shadow: none;
    cursor: pointer;

    @media (hover: hover) {
      &:hover {
        background: ${hoverShade};
      }
    }

    &:focus-visible {
      outline: 0.3em solid ${navy};
    }
  }
`
