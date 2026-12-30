import { Material } from '@gamepark/rules-api'
import { LocationType } from '../material/LocationType'
import { MaterialType } from '../material/MaterialType'
import { PlayerId } from '../PlayerId'

/** Anything that gives access to the material: a rule, or CuBirdsRules from the app */
export type MaterialProvider = {
  material(type: MaterialType): Material<PlayerId, MaterialType, LocationType>
}
