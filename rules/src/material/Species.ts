/** The 8 species, from the rarest one to the most common one */
export enum Species {
  PinkFlamingo = 1,
  Owl,
  Toucan,
  Duck,
  Parrot,
  Magpie,
  ReedWarbler,
  Robin
}

export type SpeciesDescription = {
  /** The number of copies: at the bottom left of the card */
  count: number
  /** The numbers of birds of a small flock and of a big one: at the top right of the card */
  smallFlock: number
  bigFlock: number
}

export const SpeciesDescriptions: Record<Species, SpeciesDescription> = {
  [Species.PinkFlamingo]: { count: 7, smallFlock: 2, bigFlock: 3 },
  [Species.Owl]: { count: 10, smallFlock: 3, bigFlock: 4 },
  [Species.Toucan]: { count: 10, smallFlock: 3, bigFlock: 4 },
  [Species.Duck]: { count: 13, smallFlock: 4, bigFlock: 6 },
  [Species.Parrot]: { count: 13, smallFlock: 4, bigFlock: 6 },
  [Species.Magpie]: { count: 17, smallFlock: 5, bigFlock: 7 },
  [Species.ReedWarbler]: { count: 20, smallFlock: 6, bigFlock: 9 },
  [Species.Robin]: { count: 20, smallFlock: 6, bigFlock: 9 }
}

/** How many of the revealed birds join the collection. 0 when there are not enough of them for a flock */
export const getFlockGain = (species: Species, birds: number): number => {
  const { smallFlock, bigFlock } = SpeciesDescriptions[species]
  if (birds >= bigFlock) return 2
  return birds >= smallFlock ? 1 : 0
}
