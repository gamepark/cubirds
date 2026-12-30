import { describe, expect, it, vi } from 'vitest'
import { getPortrait } from '../locators/TableLayout'
import { cardRatio } from '../material/cardSize'
import {
  getFlightPlace,
  getHomeDuration,
  getLastBeat,
  getLeaveDuration,
  getProgress,
  getTakeOffDuration,
  getTakeOffProgress,
  getWingsStart,
  beatDuration
} from './flight'

// The framework needs a browser
vi.mock('@gamepark/react-game', () => ({}))

describe('the flight of a flock', () => {
  const layout = getPortrait(114)

  it.each([1, 2, 3, 7, 12, 20])('is entirely on the table with %i birds', (count) => {
    for (let rank = 0; rank < count; rank++) {
      const { x, y, width } = getFlightPlace(rank, count, layout)
      expect(x - width / 2).toBeGreaterThanOrEqual(0)
      expect(x + width / 2).toBeLessThanOrEqual(layout.table.xMax)
      expect(y - width / cardRatio / 2).toBeGreaterThanOrEqual(layout.rows[0].y - 1)
      expect(y + width / cardRatio / 2).toBeLessThanOrEqual(layout.rows[3].y + layout.rows[3].height + 1)
    }
  })

  it('has its leader ahead', () => {
    const places = [0, 1, 2, 3, 4].map((rank) => getFlightPlace(rank, 5, layout).y)
    expect(Math.min(...places)).toBe(places[4])
  })

  it('beats its wings once it is in the V, before the first bird goes home', () => {
    for (const count of [2, 3, 7, 12]) {
      for (let rank = 0; rank < count; rank++) {
        const start = getWingsStart(rank, count)
        expect(getTakeOffProgress(start / getTakeOffDuration(count), rank, count)).toBeCloseTo(1)
        expect(start).toBeLessThan(getTakeOffDuration(count))
      }
    }
  })

  it('goes to its place with its wings, that end flat before it lands', () => {
    for (const count of [2, 3, 7, 12]) {
      for (let rank = 0; rank < count; rank++) {
        for (const time of [1, 2].flatMap((kept) => [getTakeOffDuration(count), getTakeOffDuration(count) + getHomeDuration(kept)])) {
          const beats = getLastBeat(rank, count, time)
          expect((beats * 2) % 1).toBe(0)
          const end = getWingsStart(rank, count) + beats * beatDuration - time
          expect(end).toBeGreaterThanOrEqual(beatDuration * 0.4 - 0.001)
          expect(end).toBeLessThanOrEqual(Math.min(getHomeDuration(1), getLeaveDuration(1)))
        }
      }
    }
  })

  it('takes off at the same speed whatever the number of birds', () => {
    // The leader is the last one of the flock, and the first one to leave
    const getLeaderProgress = (count: number) => getTakeOffProgress(400 / getTakeOffDuration(count), count - 1, count)
    for (const count of [1, 3, 7, 12]) expect(getLeaderProgress(count)).toBeCloseTo(getLeaderProgress(2))
  })

  it('lasts a little longer with more birds, up to a maximum', () => {
    for (const getDuration of [getTakeOffDuration, getHomeDuration, getLeaveDuration]) {
      const durations = [1, 2, 3, 4, 7, 12, 20].map(getDuration)
      expect(durations).toEqual([...durations].sort((a, b) => a - b))
      expect(getDuration(20)).toBe(getDuration(12))
    }
  })

  it('leaves one after the other, and everybody arrives', () => {
    expect(getProgress(0.1, 6, 7, 0.5)).toBeGreaterThan(0)
    expect(getProgress(0.1, 0, 7, 0.5)).toBe(0)
    for (let rank = 0; rank < 7; rank++) expect(getProgress(1, rank, 7, 0.5)).toBe(1)
  })
})
