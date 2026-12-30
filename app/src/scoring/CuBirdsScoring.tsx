import { css } from '@emotion/react'
import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { CollectionHelper, familySize } from '@gamepark/cubirds/helpers/CollectionHelper'
import { Species } from '@gamepark/cubirds/material/Species'
import { PlayerId } from '@gamepark/cubirds/PlayerId'
import { ScoringDescription } from '@gamepark/react-game'
import { getEnumValues } from '@gamepark/rules-api'
import { Trans } from 'react-i18next'
import { SpeciesIcon } from '../species/SpeciesIcon'
import { orangeDark } from '../theme/colors'
import { ResultHeader } from './ResultHeader'

/** After the values of Species */
enum Line {
  SpeciesCount = 100,
  Birds
}

type Key = Species | Line

/** The collections side by side: this is what the players compare */
export class CuBirdsScoring implements ScoringDescription<PlayerId, CuBirdsRules, Key> {
  ResultHeader = ResultHeader

  getScoringKeys(rules: CuBirdsRules): Key[] {
    return rules.isOver() ? [...getEnumValues(Species), Line.SpeciesCount, Line.Birds] : []
  }

  isScoringTotal(key: Key) {
    return key === Line.Birds
  }

  getScoringHeader(key: Key) {
    if (key === Line.SpeciesCount) return <Trans i18nKey="score.species" defaults="Species" />
    if (key === Line.Birds) return <Trans i18nKey="score.birds" defaults="Birds" />
    return <SpeciesIcon species={key as Species} css={iconCss} />
  }

  getScoringPlayerData(key: Key, player: PlayerId, rules: CuBirdsRules) {
    const collection = new CollectionHelper(rules, player)
    if (key === Line.SpeciesCount) return <strong>{collection.species.length}</strong>
    if (key === Line.Birds) return <strong>{collection.birds}</strong>
    const count = collection.count(key as Species)
    return count >= familySize ? <strong css={familyCss}>{count}</strong> : count || '–'
  }
}

const iconCss = css`
  && {
    font-size: 1.9em;
  }
`

const familyCss = css`
  color: ${orangeDark};
`
