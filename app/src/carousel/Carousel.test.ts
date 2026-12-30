import { describe, expect, it } from 'vitest'
import { Carousel } from './Carousel'

const cards = new Carousel({ name: 'cards', count: 4, visible: 2, pitch: 25, gap: 1, width: 56, margin: 1 })

describe('Carousel', () => {
  it('has as many pages as needed', () => {
    expect(cards.pages).toBe(2)
    expect(new Carousel({ ...cards.options, count: 5 }).pages).toBe(3)
    expect(new Carousel({ ...cards.options, count: 0 }).pages).toBe(1)
  })

  it('finds the page of an entry', () => {
    expect([0, 1, 2, 3].map((entry) => cards.getPageOf(entry))).toEqual([0, 0, 1, 1])
  })

  it('ends at the end of the row', () => {
    expect(cards.getOffset(0)).toBeCloseTo(0)
    // 4 x 25 - 1, with a margin on each side
    expect(cards.getOffset(1)).toBe(-45)
    expect(cards.getOffset(9)).toBe(-45)
    expect(cards.getStart(3, 1) + 25 - 1).toBe(56 - 1)
  })

  it('does not move when everything is seen', () => {
    expect(new Carousel({ ...cards.options, count: 2 }).getOffset(1)).toBeCloseTo(0)
  })

  it('makes the hidden pieces enter by the closest edge', () => {
    expect(cards.getEntrance(20, 3)).toBeUndefined()
    expect(cards.getEntrance(90, 3)).toBe(59)
    expect(cards.getEntrance(-40, 3)).toBe(-3)
  })

  it('changes page with a long swipe, or a short and quick one', () => {
    expect(cards.getSwipedPage(0, -20, 0)).toBe(1)
    expect(cards.getSwipedPage(0, -5, 0)).toBe(0)
    expect(cards.getSwipedPage(0, -5, -0.1)).toBe(1)
    expect(cards.getSwipedPage(1, 20, 0)).toBe(0)
    expect(cards.getSwipedPage(1, -20, 0)).toBe(1)
  })

  it('resists at both ends', () => {
    expect(cards.getSwipeShift(0, -8)).toBe(-8)
    expect(cards.getSwipeShift(0, 8)).toBe(2)
  })
})
