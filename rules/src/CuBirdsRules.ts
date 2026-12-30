import { CompetitiveRank, hideItemId, hideItemIdToOthers, MaterialGame, MaterialMove, PositiveSequenceStrategy, SecretMaterialRules, TimeLimit } from '@gamepark/rules-api'
import { CollectionHelper } from './helpers/CollectionHelper'
import { LocationType } from './material/LocationType'
import { MaterialType } from './material/MaterialType'
import { PlayerId } from './PlayerId'
import { CompleteFlockRule } from './rules/CompleteFlockRule'
import { DrawCardsRule } from './rules/DrawCardsRule'
import { EndRoundRule } from './rules/EndRoundRule'
import { EndTurnRule } from './rules/EndTurnRule'
import { LayBirdsRule } from './rules/LayBirdsRule'
import { NewRoundRule } from './rules/NewRoundRule'
import { RefillRowRule } from './rules/RefillRowRule'
import { RuleId } from './rules/RuleId'

/**
 * This class implements the rules of the board game.
 * It must follow Game Park "Rules" API so that the Game Park server can enforce the rules.
 */
export class CuBirdsRules
  extends SecretMaterialRules<PlayerId, MaterialType, LocationType>
  implements
    TimeLimit<MaterialGame<PlayerId, MaterialType, LocationType>, MaterialMove<PlayerId, MaterialType, LocationType>, PlayerId>,
    CompetitiveRank<MaterialGame<PlayerId, MaterialType, LocationType>, MaterialMove<PlayerId, MaterialType, LocationType>, PlayerId>
{
  rules = {
    [RuleId.LayBirds]: LayBirdsRule,
    [RuleId.RefillRow]: RefillRowRule,
    [RuleId.DrawCards]: DrawCardsRule,
    [RuleId.CompleteFlock]: CompleteFlockRule,
    [RuleId.EndTurn]: EndTurnRule,
    [RuleId.EndRound]: EndRoundRule,
    [RuleId.NewRound]: NewRoundRule
  }

  locationsStrategies = {
    [MaterialType.BirdCard]: {
      [LocationType.DrawPile]: new PositiveSequenceStrategy(),
      [LocationType.DiscardPile]: new PositiveSequenceStrategy(),
      [LocationType.Row]: new PositiveSequenceStrategy(),
      [LocationType.Hand]: new PositiveSequenceStrategy(),
      [LocationType.Flock]: new PositiveSequenceStrategy(),
      [LocationType.Collection]: new PositiveSequenceStrategy()
    }
  }

  hidingStrategies = {
    [MaterialType.BirdCard]: {
      [LocationType.DrawPile]: hideItemId,
      [LocationType.Hand]: hideItemIdToOthers
    }
  }

  /** The player whose collection is complete, if the game did not stop because of a lack of cards */
  get winner(): PlayerId | undefined {
    return this.players.find((player) => new CollectionHelper(this, player).hasWon)
  }

  /** The complete collection, otherwise the most birds. The rulebook does not rank the players who lost: they are ranked by their birds too */
  rankPlayers(playerA: PlayerId, playerB: PlayerId): number {
    const { winner } = this
    if (winner === playerA) return -1
    if (winner === playerB) return 1
    return new CollectionHelper(this, playerB).birds - new CollectionHelper(this, playerA).birds
  }

  giveTime(): number {
    return this.game.rule?.id === RuleId.LayBirds ? 45 : 10
  }
}
