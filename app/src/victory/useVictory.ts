import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { useRules } from '@gamepark/react-game'
import { useEffect, useRef, useState } from 'react'
import { usePageVisible } from './usePageVisible'
import { fadeDuration, getResultTime, getVictoryBirds } from './victoryBirds'

const hasReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** The longest delay of a timeout: the result waits for the player to come back */
const untilBack = 2 ** 31 - 1

/**
 * The end of the game, once: not when a finished game is opened again. It waits for a player who looks at another page.
 * Any touch goes straight to the result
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
    setCelebrating(count > 0 && !hasReducedMotion())
  }, [isOver, count, isVisible])

  useEffect(() => {
    if (!isCelebrating) return
    const skip = () => {
      setCelebrating(false)
      setSkipped(true)
    }
    const timeout = setTimeout(() => setCelebrating(false), getResultTime(count) + fadeDuration)
    window.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    return () => {
      clearTimeout(timeout)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
  }, [isCelebrating, count])

  const getResultDelay = () => {
    if (!isVisible && !isSeen) return untilBack
    return isSkipped || !count || hasReducedMotion() ? 0 : getResultTime(count)
  }
  return { isCelebrating, resultDelay: getResultDelay() }
}
