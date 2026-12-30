import { birdCards } from '@gamepark/cubirds/material/BirdCard'

const files = import.meta.glob<string>('../images/cards/*.jpg', { eager: true, import: 'default' })

export const cardImages: Record<number, string> = Object.fromEntries(birdCards.map((id) => [id, files[`../images/cards/${id}.jpg`]]))
