import { Side } from '../material/Row'

export enum Memory {
  Round = 1,
  /** The player who deals the cards and plays first in the round */
  Dealer,
  /** The row where birds have just been taken */
  Row,
  /** The cards that a player must still draw once the discard pile is shuffled */
  MissingCards,
  /** For each row, the side where birds were laid last: the rows that are too long for the screen are seen from there */
  LastSides
}

export type LastSides = Partial<Record<number, Side>>
