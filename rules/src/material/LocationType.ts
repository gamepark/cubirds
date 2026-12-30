export enum LocationType {
  DrawPile = 1,
  DiscardPile,
  /** One of the 4 rows at the center of the table: the id is the number of the row, x the place of the card from the left */
  Row,
  Hand,
  /** The birds of a species that a player reveals to complete a flock: the id is how many they are, x their rank */
  Flock,
  /** The birds in front of a player: the id is the species */
  Collection,
  /** The numbers printed on a card, only for the tutorial that shows them */
  FlockNumbers
}
