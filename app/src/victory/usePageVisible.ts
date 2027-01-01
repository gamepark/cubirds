import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  window.addEventListener('visibilitychange', onChange)
  return () => window.removeEventListener('visibilitychange', onChange)
}

/** False while the player looks at another tab, or at another application on a phone */
export const usePageVisible = () => useSyncExternalStore(subscribe, () => document.visibilityState === 'visible')
