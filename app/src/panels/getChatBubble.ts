import { SpeechBubbleDirection, SpeechBubbleProps } from '@gamepark/react-game'
import { TableLayout } from '../locators/TableLayout'

/** What a player writes in the chat, beside their avatar. The size of the avatar is in em of the table, as the place of the panel */
export const getChatBubble = (avatarSize: number, rect: { x: number; width: number }, { isPortrait, table }: Pick<TableLayout, 'isPortrait' | 'table'>): SpeechBubbleProps => {
  if (!isPortrait) return { style: { fontSize: `${2.3 / avatarSize}em` } }
  // The panels are side by side on a narrow screen: the bubble opens towards the middle, and stays beside the avatar it belongs to
  const isLeft = rect.x + rect.width / 2 < (table.xMin + table.xMax) / 2
  return {
    direction: isLeft ? SpeechBubbleDirection.BOTTOM_RIGHT : SpeechBubbleDirection.BOTTOM_LEFT,
    style: { fontSize: `${2.5 / avatarSize}em`, maxWidth: 'min(15em, 48vw)' }
  }
}
