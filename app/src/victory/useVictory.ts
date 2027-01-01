import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { useRules } from '@gamepark/react-game'
import { useEffect, useRef, useState } from 'react'
import { usePageVisible } from './usePageVisible'
import { fadeDuration, getResultTime, getSkippableTime, getVictoryBirds } from './victoryBirds'

/** The longest delay of a timeout: the result waits for the player to come back */
const untilBack = 2 ** 31 - 1

/**
 * The end of the game, once: not when a finished game is opened again. It waits for a player who looks at another page.
 * Once everything is displayed, any touch goes straight to the result
 */
export const useVictory = () => {
  const rules = useRules<CuBirdsRules>()
  const isOver = rules?.isOver()
  const count = rules && isOver ? getVictoryBirds(rules).length : 0
  const isVisible = usePageVisible()
  const hasBeenPlaying = useRef(false)
  const [isSeen, setSeen] = useState(false)
  const [isCelebrating, setCelebrating] = useState(false)
  const [isSkipped, setSkipped] = useState(false)

  useEffect(() => {
    if (isOver === false) hasBeenPlaying.current = true
    if (!isOver || !hasBeenPlaying.current || !isVisible) return
    hasBeenPlaying.current = false
    setSeen(true)
    setCelebrating(count > 0)
  }, [isOver, count, isVisible])

  useEffect(() => {
    if (!isCelebrating) return
    const skip = () => {
      setCelebrating(false)
      setSkipped(true)
    }
    const timeout = setTimeout(() => setCelebrating(false), getResultTime(count) + fadeDuration)
    const skippable = setTimeout(() => {
      window.addEventListener('pointerdown', skip)
      window.addEventListener('keydown', skip)
    }, getSkippableTime(count))
    return () => {
      clearTimeout(timeout)
      clearTimeout(skippable)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
  }, [isCelebrating, count])

  const getResultDelay = () => {
    if (!isVisible && !isSeen) return untilBack
    return isSkipped || !count ? 0 : getResultTime(count)
  }
  return { isCelebrating, resultDelay: getResultDelay() }
}
