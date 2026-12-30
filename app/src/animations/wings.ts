import { css, keyframes } from '@emotion/react'
import { getTableLayout } from '../locators/TableLayout'
import { cardWidth } from '../material/cardSize'
import { getFlightPlace, getLastBeat, getTakeOffDuration, getTakeOffProgress, getWingsStart, beatDuration } from './flight'

/** The birds still fly to their place without it: only the wings stop */
const withMotion = '@media (prefers-reduced-motion: no-preference)'

const steps = Array.from({ length: 25 }, (_, index) => index / 24)

/** The wings are open flat every half beat. The strength is a part of the full movement */
const getFrames = (scale: number, getMoment: (time: number) => { beat: number; strength: number }) =>
  keyframes(
    steps
      .map((time) => {
        const { beat, strength } = getMoment(time)
        const move = Math.sin(beat * 2 * Math.PI) * strength
        const angle = (move * 24 * Math.PI) / 180
        const transform = `translateY(${((move * 0.7) / scale).toFixed(3)}em) skewY(${(Math.sin(angle) * 9).toFixed(2)}deg) scaleX(${Math.cos(angle).toFixed(3)})`
        return `${(time * 100).toFixed(2)}% { transform: ${transform}; }`
      })
      .join(' ')
  )

const toSeconds = (time: number) => `${(time / 1000).toFixed(3)}s`

const getScale = (rank: number, count: number) => getFlightPlace(rank, count, getTableLayout()).width / cardWidth

const getBeat = (rank: number, count: number) => {
  const beat = getFrames(getScale(rank, count), (time) => ({ beat: time, strength: 1 }))
  return css`
    ${withMotion} {
      animation: ${beat} ${toSeconds(beatDuration)} linear ${toSeconds(getWingsStart(rank, count))} infinite;
    }
  `
}

/**
 * The framework moves the card, and the wings beat on the wrapper inside it. They are a single animation from the take-off to the landing: between 2 moves,
 * the game draws the table again for a moment, and the browser goes on with the wings meanwhile. Nothing seems to stop.
 * The browser keeps an animation as long as its name, its duration and its delay remain the same.
 */
export const getTakeOffWings = (rank: number, count: number, isMine: boolean) => {
  const start = getWingsStart(rank, count)
  const scale = getScale(rank, count)
  const spread = getFrames(scale, (time) => {
    const t = getTakeOffProgress((time * start) / getTakeOffDuration(count), rank, count)
    // The others are face down until they take off
    const strength = Math.min(1, Math.max(0, isMine ? t * 3 - 1 : t * 6 - 5))
    return { beat: ((time - 1) * start) / beatDuration, strength }
  })
  const beat = getFrames(scale, (time) => ({ beat: time, strength: 1 }))
  return css`
    ${withMotion} {
      && > * > * {
        animation:
          ${spread} ${toSeconds(start)} linear,
          ${beat} ${toSeconds(beatDuration)} linear ${toSeconds(start)} infinite;
      }
    }
  `
}

/** In the air, while nothing moves the bird: on the card */
export const getFlockWings = (rank: number, count: number) => css`
  > * {
    ${getBeat(rank, count)}
  }
`

/** On the way to its place: the wings stop flat before the bird lands. The time is when it leaves, from the take-off */
export const getLandingWings = (rank: number, count: number, time: number) => css`
  && > * > * {
    ${getBeat(rank, count)}
    animation-iteration-count: ${getLastBeat(rank, count, time)};
  }
`
