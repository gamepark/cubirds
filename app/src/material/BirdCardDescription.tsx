import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { BirdCard } from '@gamepark/cubirds/material/BirdCard'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { CardDescription, ItemContext } from '@gamepark/react-game'
import { isMoveItemsAtOnce, MaterialItem, MaterialMove, MaterialMoveBuilder } from '@gamepark/rules-api'
import { getFlockWings } from '../animations/wings'
import { BirdCardHelp } from '../help/BirdCardHelp'
import back from '../images/cards/back.jpg'
import { cardImages } from './cardImages'
import { cardBorderRadius, cardHeight, cardWidth } from './cardSize'
import { speciesImages } from '../species/speciesImages'
import { getHandGroups, getSeenGroup } from '../hand/handPlaces'
import { getSelectedSpecies } from '../hand/selection'
import { getTableLayout } from '../locators/TableLayout'
import { SelectedCardMenu } from '../hand/SelectedCardMenu'

type Item = MaterialItem<PlayerId, LocationType, BirdCard>
type Context = ItemContext<PlayerId, MaterialType, LocationType>

class BirdCardDescription extends CardDescription<PlayerId, MaterialType, LocationType, BirdCard> {
  width = cardWidth
  height = cardHeight
  borderRadius = cardBorderRadius
  images = cardImages
  backImage = back
  help = BirdCardHelp

  getImages() {
    return [...super.getImages(), ...Object.values(speciesImages)]
  }

  /** On a horizontal screen, the picture stays between the title and the navigation */
  getHelpDisplayExtraCss() {
    return css`
      @media (orientation: landscape) {
        font-size: ${66 / cardHeight}em;
      }
    `
  }

  /** The wings go on between the moves of a flock */
  getItemExtraCss({ location: { type, id, x = 0 } }: Item) {
    return type === LocationType.Flock ? getFlockWings(x, id as number) : undefined
  }

  /** All the birds of the species follow the one that is dragged */
  canDrag(move: MaterialMove<PlayerId, MaterialType, LocationType>, { index }: Context) {
    return isMoveItemsAtOnce(move) && move.location.type === LocationType.Row && move.indexes.includes(index)
  }

  /** When my hand is seen page by page, a finger that slides turns the page */
  isHeldToDrag({ location }: Item, { rules, player }: Context) {
    if (location.type !== LocationType.Hand || player === undefined || location.player !== player) return false
    return getHandGroups(rules as CuBirdsRules, player, getTableLayout())[0]?.isPaged ?? false
  }

  /** In a hand, a click selects the species. The menu makes the framework select the card, and carries its help */
  getItemMenu(item: Item, context: Context, legalMoves: MaterialMove<PlayerId, MaterialType, LocationType>[]) {
    const rules = context.rules as CuBirdsRules
    // Not from the rule: it remains the same until the end of the animations, and the cards would shine too early
    if (!legalMoves.some((move) => this.canDrag(move, context))) return
    const layout = getTableLayout()
    const group = getHandGroups(rules, context.player!, layout).find(({ indexes }) => indexes.includes(context.index))
    if (!group) return
    const { card, first, step, center, indexes, isPaged } = getSeenGroup(group, getSelectedSpecies(rules), layout)
    const x = first + indexes.indexOf(context.index) * step
    // With pages, only the framework knows where the card is
    const room = isPaged ? Infinity : layout.table.xMax - x
    return (
      <SelectedCardMenu move={MaterialMoveBuilder.displayMaterialHelp(MaterialType.BirdCard, item, context.index)} card={card} count={center - x} room={room} />
    )
  }

  displayHelp(item: Item, context: Context) {
    // A pile opens as a whole
    const { type } = item.location
    if (type === LocationType.DrawPile || type === LocationType.DiscardPile) return MaterialMoveBuilder.displayLocationHelp({ type })
    if (item.id === undefined) return
    return super.displayHelp(item, context)
  }
}

export const birdCardDescription = new BirdCardDescription()
