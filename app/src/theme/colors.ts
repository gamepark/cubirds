import { PlayerId } from '@gamepark/cubirds/PlayerId'

/** The titles of the rulebook */
export const navy = '#0b3a63'
export const navyDark = '#062743'
export const navyLight = '#1c5a8f'
/** The clouds of the cards */
export const cloud = '#ffffff'
export const cloudShade = '#e4f1f6'
export const mist = '#cfe6ee'
export const mistDark = '#b4d5e1'
export const muted = '#4d6b82'
/** The frame of the flocks in the rulebook, and the beaks */
export const orange = '#f7931e'
export const orangeDark = '#d96a05'
export const orangeHover = '#ffa63f'
export const orangeDarkHover = '#e87a14'
export const orangeEdge = '#9a4700'
/** The meadow */
export const grass = '#7eb02f'
export const grassDark = '#4f7d17'
export const red = '#c8322b'
export const redDark = '#96211b'
export const redHover = '#dd4a42'
export const redEdge = '#6b1510'
export const disabled = '#a9b9c4'
/** The wire of the fences */
export const wire = '#b9c8d3'
export const post = '#8a6a45'

export const softShadow = '#06274355'
export const shadow = '#06274388'
export const deepShadow = '#062743cc'
export const shine = '#ffffff66'
/** The hover of what can be touched, on a cloud */
export const hoverShade = '#0b3a6312'
export const activeGlow = '#ffd16a'
/** The framed examples of the rulebook, with a tab */
export const frame = '#89d2da'
export const frameLight = '#e6f5f6'
/** The frame of the flocks in the rulebook: who plays, and what is taken */
export const flockFrame = '#f89c34'
export const flockFrameLight = '#fedebb'
export const veil = '#ffffff26'
export const veilLight = '#ffffff1f'

/** Behind the table while its picture is loaded */
export const tableColor = '#d3eff0'
/** Over the picture of the table, that has the colors of the cards: they stand out */
export const tableVeil = '#ffffff80'

/** Colors of the birds: the game has no color for the players */
const playerPalette = ['#c8322b', '#0c7f7b', '#b83c6e', '#4a4fae', '#7a5236']
export const getPlayerColor = (player: PlayerId) => playerPalette[(player - 1) % playerPalette.length]

/** The numbers of the cards are in a bold italic, close to this one */
export const textFont = "'Fira Sans', sans-serif"
export const displayFont = "italic 800 1em 'Fira Sans', sans-serif"
export const fontsUrl = 'https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@0,400;0,500;0,600;0,700;1,800&display=swap'
