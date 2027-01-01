import { CuBirdsRules } from '@gamepark/cubirds/CuBirdsRules'
import { useRules } from '@gamepark/react-game'
import { useEffect, useRef, useState } from 'react'
import { fadeDuration, getResultTime, getVictoryBirds } from './victoryBirds'

const hasReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** The end of the game, once: not when a finished game is opened again. Any touch goes straight to the result */
export const useVictory = () => {
  const rules = useRules<CuBirdsRules>()
  const isOver = rules?.isOver()
  const count = rules && isOver ? getVictoryBirds(rules).length : 0
  const hasBeenPlaying = useRef(false)
  const [isCelebrating, setCelebrating] = useState(false)
  const [isSkipped, setSkipped] = useState(false)

  useEffect(() => {
    if (isOver === false) hasBeenPlaying.current = true
    if (!isOver || !hasBeenPlaying.current) return
    hasBeenPlaying.current = false
    setCelebrating(count > 0 && !hasReducedMotion())
  }, [isOver, count])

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

  const resultDelay = isSkipped || !count || hasReducedMotion() ? 0 : getResultTime(count)
  return { isCelebrating, resultDelay }
}
