import { CollectionHelper } from '@gamepark/cubirds/helpers/CollectionHelper'
import { LocationType } from '@gamepark/cubirds/material/LocationType'
import { MaterialType } from '@gamepark/cubirds/material/MaterialType'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { ItemContext, Locator } from '@gamepark/react-game'
import { MaterialItem } from '@gamepark/rules-api'
import { getShownSpecies, getSpeciesPlace } from '../panels/speciesPlace'
import { getPlayerPanel } from './getPlayerPanel'
import { layers } from './layers'
import { getTableLayout } from './TableLayout'

type Item = MaterialItem<PlayerId, LocationType>
type Context = ItemContext<PlayerId, MaterialType, LocationType>

/** The birds of a collection are counted on the panel of the player: the cards fly up to the icon of their species */
class CollectionLocator extends Locator<PlayerId, MaterialType, LocationType> {
  hide() {
    return true
  }

  placeItem({ location: { player, id } }: Item, { rules, player: me }: Context) {
    const layout = getTableLayout()
    const players = rules.players.length
    const shown = getShownSpecies(new CollectionHelper(rules, player!), players, layout)
    const { x, y } = getSpeciesPlace(id as number, getPlayerPanel(rules.players, player!, me), shown, players, layout)
    return [`translate3d(${x}em, ${y}em, ${layers.flight}em)`, 'scale(0.25)']
  }
}

export const collectionLocator = new CollectionLocator()
