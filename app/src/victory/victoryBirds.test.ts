import { describe, expect, it, vi } from 'vitest'
import { cardRatio } from '../material/cardSize'
import { fadeDuration, getBirdsGrid, getResultTime, getSkippableTime } from './victoryBirds'

// The framework needs a browser
vi.mock('@gamepark/react-game', () => ({}))

const counts = Array.from({ length: 16 }, (_, index) => index + 1)

describe('The birds of the victory', () => {
  it.each(counts)('%i birds: the result opens in less than 4 seconds', (count) => {
    expect(getResultTime(count) + fadeDuration).toBeLessThan(4000)
  })

  it.each(counts)('%i birds: a touch can skip them in less than 2 seconds, before the result', (count) => {
    expect(getSkippableTime(count)).toBeLessThan(2000)
    expect(getSkippableTime(count)).toBeLessThan(getResultTime(count))
  })

  it.each(counts)('%i birds: they all stay on the screen, with room for the words', (count) => {
    for (const { isPortrait, width, height } of [
      { isPortrait: true, width: 56, height: 81 },
      { isPortrait: false, width: 140, height: 100 }
    ]) {
      const grid = getBirdsGrid(count, isPortrait, width)
      expect(grid.lineWidth).toBeLessThanOrEqual(width)
      expect(grid.lines * (grid.width / cardRatio + grid.gap)).toBeLessThan(height / 2)
    }
  })
})
