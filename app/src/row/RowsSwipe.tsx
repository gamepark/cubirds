import { usePlay } from '@gamepark/react-game'
import { FC, PropsWithChildren } from 'react'
import { CarouselSwipe } from '../carousel/CarouselSwipe'
import { useSpeciesToLay } from '../hand/selection'
import { useFollowLaidBirds } from './useFollowLaidBirds'
import { useRowCarousels } from './useRowCarousels'

/** Around the table: a finger slides the long rows. Once a species is chosen, a touch lays it: only the arrows change the page */
export const RowsSwipe: FC<PropsWithChildren> = ({ children }) => {
  const carousels = useRowCarousels()
  const isLaying = useSpeciesToLay() !== undefined
  const play = usePlay()
  useFollowLaidBirds()
  return (
    <CarouselSwipe
      carousels={isLaying ? [] : carousels}
      onChange={(carousel, page) => play(carousels.find((row) => row.carousel.options.name === carousel.options.name)!.getPageMove(page), { transient: true })}
    >
      {children}
    </CarouselSwipe>
  )
}
