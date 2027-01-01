import { describe, expect, it, vi } from 'vitest'
import { getLandscape, getPortrait, getRowPlaces } from './TableLayout'

// The framework needs a browser
vi.mock('@gamepark/react-game', () => ({}))

const heights = Array.from({ length: 51 }, (_, index) => 74 + index)

describe('The rows on a vertical screen', () => {
  it.each(heights)('%i em high: a row of 3 birds is centered, with the places to lay birds next to it', (height) => {
    const layout = getPortrait(height)
    const { places, card, left, right, center } = getRowPlaces(1, [1, 2, 3], layout)
    expect(places[1]).toBeCloseTo(center)
    expect(right - left).toBeCloseTo(3 * card)
  })

  it.each(heights)('%i em high: a very long row is wider than the screen', (height) => {
    const layout = getPortrait(height)
    const { places } = getRowPlaces(
      1,
      Array.from({ length: 24 }, (_, index) => 1 + (index % 8)),
      layout
    )
    expect(places[places.length - 1]).toBeGreaterThan(layout.table.xMax)
  })
})

describe('My hand on a horizontal screen', () => {
  it('stops above the bar of a phone', () => {
    const { hand, table } = getLandscape(200, true)
    // The bar of an iPhone is 21 px high, on a screen that has at least 330 px
    expect(((table.yMax - hand.y - hand.height) / 100) * 330).toBeGreaterThan(21)
  })
})
