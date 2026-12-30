import { faChevronLeft } from '@fortawesome/free-solid-svg-icons/faChevronLeft'
import { faChevronRight } from '@fortawesome/free-solid-svg-icons/faChevronRight'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { FC, ReactNode } from 'react'
import { Carousel } from './Carousel'

export type CarouselArrow = { side: 'left' | 'right'; page: number; icon: ReactNode }

type Props = {
  carousel: Carousel
  page: number
  /** The button is drawn by the game */
  children: (arrow: CarouselArrow) => ReactNode
}

/** An arrow on each side where there is another page */
export const CarouselArrows: FC<Props> = ({ carousel, page, children }) => (
  <>
    {page > 0 && children({ side: 'left', page: page - 1, icon: <FontAwesomeIcon icon={faChevronLeft} /> })}
    {page < carousel.pages - 1 && children({ side: 'right', page: page + 1, icon: <FontAwesomeIcon icon={faChevronRight} /> })}
  </>
)
