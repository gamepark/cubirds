import { css } from '@emotion/react'
import { FC, HTMLAttributes } from 'react'
import { Carousel } from './Carousel'
import { useCarouselArea } from './CarouselContext'

/** Where a swipe can begin. It must be as wide as the carousel, and the game gives its place */
export const CarouselArea: FC<{ carousel: Carousel } & HTMLAttributes<HTMLDivElement>> = ({ carousel, ...props }) => (
  <div ref={useCarouselArea(carousel)} css={areaCss} {...props} />
)

const areaCss = css`
  position: absolute;
`
