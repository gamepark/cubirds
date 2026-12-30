import { Species } from '@gamepark/cubirds/material/Species'
import owl from '../images/species/2.webp'
import flamingo from '../images/species/1.webp'
import toucan from '../images/species/3.webp'
import duck from '../images/species/4.webp'
import parrot from '../images/species/5.webp'
import magpie from '../images/species/6.webp'
import warbler from '../images/species/7.webp'
import robin from '../images/species/8.webp'

export const speciesImages: Record<Species, string> = {
  [Species.PinkFlamingo]: flamingo,
  [Species.Owl]: owl,
  [Species.Toucan]: toucan,
  [Species.Duck]: duck,
  [Species.Parrot]: parrot,
  [Species.Magpie]: magpie,
  [Species.ReedWarbler]: warbler,
  [Species.Robin]: robin
}
