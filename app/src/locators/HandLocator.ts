import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { CarouselLocator, ItemContext, MaterialContext } from '@gamepark/react-game'
import { Location, MaterialItem } from '@gamepark/rules-api'
import { getStripPages } from '../carousel/strip'
import { HandArrow } from '../hand/HandArrow'
import { getHandGroups, getHandStrip, getSeenGroup } from '../hand/handPlaces'
import { getSelectedSpecies } from '../hand/selection'
import { cardWidth } from '../material/cardSize'
import { getHandIcon } from '../panels/handIcon'
import { getPlayerPanel } from './getPlayerPanel'
import { getCardHover } from './hoverSize'
import { layers } from './layers'
import { getTableLayout } from './TableLayout'

type Item = MaterialItem<PlayerId, LocationType>
type Context = ItemContext<PlayerId, MaterialType, LocationType>

class BirdHandLocator extends CarouselLocator<PlayerId, MaterialType, LocationType> {
  /** The hands of the others are numbers on their panels: their cards are only seen when they come or go */
  hide(item: Item, { player }: Context) {
    return item.location.player !== player
  }

  getPositionDependencies(location: Location<PlayerId, LocationType>, context: Context) {
    if (location.player !== context.player) return true
    const rules = context.rules as CuBirdsRules
    const { groups, selected } = this.getHand(rules, location.player!)
    return [groups, selected, getTableLayout()]
  }

  private getHand(rules: CuBirdsRules, player: PlayerId) {
    const layout = getTableLayout()
    return { layout, groups: getHandGroups(rules, player, layout), selected: getSelectedSpecies(rules) }
  }

  /** A hand that is too large for a phone is seen page by page */
  getCarousel(location: Location<PlayerId, LocationType>, { rules, player }: MaterialContext<PlayerId, MaterialType, LocationType>) {
    if (player === undefined || location.player !== player) return undefined
    const { layout, groups } = this.getHand(rules as CuBirdsRules, player)
    const strip = getHandStrip(groups, layout)
    if (!strip) return undefined
    return {
      ...getStripPages(strip),
      page: 0,
      y: layout.hand.y + layout.hand.height / 2,
      z: layers.hand + 6,
      cssVariable: this.getCarouselCssVariable(location),
      arrowSize: 1,
      showHiddenCount: false,
      Arrow: HandArrow
    }
  }

  getItemCoordinates({ location: { player } }: Item, context: Context) {
    const rules = context.rules as CuBirdsRules
    if (player !== context.player) {
      const panel = getPlayerPanel(rules.players, player!, context.player)
      const icon = getHandIcon(panel, getTableLayout())
      return { x: panel.x + icon.x, y: panel.y + icon.y, z: layers.flight }
    }
    const { layout, groups, selected } = this.getHand(rules, player!)
    const position = groups.findIndex(({ indexes }) => indexes.includes(context.index))
    if (position < 0) return { x: layout.hand.x + layout.hand.width / 2, y: layout.hand.y + layout.hand.height / 2, z: layers.hand }
    const { species, indexes, first, step, y } = getSeenGroup(groups[position], selected, layout)
    const rank = indexes.indexOf(context.index)
    // The selected birds are over all the others
    const level = species === selected ? groups.length : position
    return { x: first + rank * step, y, z: layers.hand + level * 0.5 + rank * 0.05 }
  }

  private getCardWidth({ rules, player, index }: Context) {
    const { layout, groups, selected } = this.getHand(rules as CuBirdsRules, player!)
    const group = groups.find(({ indexes }) => indexes.includes(index))
    return group ? getSeenGroup(group, selected, layout).card : (groups[0]?.card ?? layout.handCard)
  }

  placeItem(item: Item, context: Context) {
    const width = item.location.player === context.player ? this.getCardWidth(context) : getHandIcon({ width: 0 }, getTableLayout()).width
    return [...super.placeItem(item, context), `scale(${(width / cardWidth).toFixed(3)})`]
  }

  getHoverTransform(item: Item, context: Context) {
    if (getSelectedSpecies(context.rules as CuBirdsRules)) return []
    const { layout, groups } = this.getHand(context.rules as CuBirdsRules, context.player!)
    const { x, y } = this.getItemCoordinates(item, context)
    // With pages, only the framework knows where the hand is: the card grows where it lies
    return getCardHover({ x: groups[0]?.isPaged ? layout.table.xMax / 2 : x, y }, this.getCardWidth(context))
  }
}

export const handLocator = new BirdHandLocator()
