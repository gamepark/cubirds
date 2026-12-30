import { useScreen } from '@gamepark/react-game'
import { useSyncExternalStore } from 'react'
import { getTableLayout } from './TableLayout'

const listenToWindow = (listener: () => void) => {
  window.addEventListener('resize', listener)
  return () => window.removeEventListener('resize', listener)
}

export const useTableLayout = () => {
  // The layout is read from the screen: a new screen renders again
  useScreen()
  return useSyncExternalStore(listenToWindow, getTableLayout)
}
