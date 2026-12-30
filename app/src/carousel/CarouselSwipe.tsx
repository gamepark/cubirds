import { css } from '@emotion/react'
import { layoutDurationVariable } from '@gamepark/react-game'
import { FC, PropsWithChildren, PointerEvent, useRef } from 'react'
import { Carousel } from './Carousel'
import { CarouselAreas, CarouselContext } from './CarouselContext'

export type SwipedCarousel = { carousel: Carousel; page: number }

type Props = {
  /** The ones that can slide now: none when every row is entirely seen */
  carousels: SwipedCarousel[]
  onChange: (carousel: Carousel, page: number) => void
}

type Swipe = SwipedCarousel & { em: number; id: number; x: number; y: number; isSliding: boolean; last: { x: number; time: number }; speed: number }

/** The same distance as the clicks of the framework */
const slideDistance = 5

const hasOwnGesture = (target: EventTarget) => target instanceof Element && target.closest('[aria-roledescription="draggable"][aria-disabled="false"], button') !== null

/** Around the table: a finger, or the mouse, slides the row of the carousel where it begins, from its {@link CarouselArea} */
export const CarouselSwipe: FC<PropsWithChildren<Props>> = ({ carousels, onChange, children }) => {
  const boxRef = useRef<HTMLDivElement>(null)
  const areasRef = useRef<CarouselAreas>(new Map())
  const swipe = useRef<Swipe>(undefined)

  const findCarousel = ({ clientX, clientY }: PointerEvent) => {
    for (const { carousel, page } of carousels) {
      const rect = areasRef.current.get(carousel.options.name)?.getBoundingClientRect()
      if (rect && clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
        return { carousel, page, em: rect.width / carousel.options.width }
      }
    }
    return undefined
  }

  const onPointerDownCapture = (event: PointerEvent) => {
    if (!event.isPrimary) return stop()
    swipe.current = undefined
    if (event.button || hasOwnGesture(event.target)) return
    const found = findCarousel(event)
    if (!found || found.carousel.pages < 2) return
    swipe.current = { ...found, id: event.pointerId, x: event.clientX, y: event.clientY, isSliding: false, last: { x: event.clientX, time: event.timeStamp }, speed: 0 }
  }

  const onPointerMove = ({ pointerId, clientX, clientY, timeStamp }: PointerEvent) => {
    const current = swipe.current
    const box = boxRef.current
    if (!current || !box || current.id !== pointerId) return
    const { carousel, page, em } = current
    const distance = clientX - current.x
    if (!current.isSliding) {
      const height = Math.abs(clientY - current.y)
      if (Math.max(Math.abs(distance), height) <= slideDistance) return
      if (height > Math.abs(distance)) return void (swipe.current = undefined)
      current.isSliding = true
      box.style.setProperty(layoutDurationVariable, '0s')
    }
    const time = timeStamp - current.last.time
    if (time > 0) current.speed = (clientX - current.last.x) / time
    current.last = { x: clientX, time: timeStamp }
    box.style.setProperty(carousel.variable, `${carousel.getSwipeShift(page, distance / em).toFixed(2)}em`)
  }

  /** The pieces go from where the finger leaves them to their new place, with their usual transition */
  const stop = () => {
    boxRef.current?.style.removeProperty(layoutDurationVariable)
    if (swipe.current) boxRef.current?.style.removeProperty(swipe.current.carousel.variable)
    swipe.current = undefined
  }

  const onPointerUp = ({ clientX, timeStamp }: PointerEvent) => {
    const current = swipe.current
    if (!current) return
    const { carousel, page, em, isSliding } = current
    stop()
    if (!isSliding) return
    // The finger can stop before it leaves
    const speed = timeStamp - current.last.time > 80 ? 0 : current.speed
    const next = carousel.getSwipedPage(page, (clientX - current.x) / em, speed / em)
    if (next !== page) onChange(carousel, next)
  }

  return (
    <CarouselContext.Provider value={areasRef}>
      <div ref={boxRef} css={boxCss} onPointerDownCapture={onPointerDownCapture} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={stop}>
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

/** It has no box of its own: the table stays where it is */
const boxCss = css`
  display: contents;
`
