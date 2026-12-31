export enum CustomMoveType {
  /** The player does not want the 2 cards of the draw pile */
  DeclineCards = 1,
  EndTurn,
  /** The player wants the 2 cards, but the draw pile is empty: the discard pile is shuffled first */
  DrawCards
}
