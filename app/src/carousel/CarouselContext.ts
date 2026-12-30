import { createContext, RefObject, useCallback, useContext } from 'react'
import { Carousel } from './Carousel'

/** Where a swipe can begin, for each carousel of the table */
export type CarouselAreas = Map<string, HTMLElement>

export const CarouselContext = createContext<RefObject<CarouselAreas>>({ current: new Map() })

/** The ref of the element that is the area of a carousel */
export const useCarouselArea = ({ options: { name } }: Carousel) => {
  const areas = useContext(CarouselContext)
  return useCallback(
    (element: HTMLElement | null) => {
      if (element) areas.current.set(name, element)
      else areas.current.delete(name)
    },
    [areas, name]
  )
}
