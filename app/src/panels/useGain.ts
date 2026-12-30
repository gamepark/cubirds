import { useEffect, useState } from 'react'

/** Several changes in a row are shown as a single gain, in milliseconds */
const settleTime = 500

/** What has just been added to a value, or taken from it. The id changes each time, for the animation to start again */
export const useGain = (value: number) => {
  const [settled, setSettled] = useState({ value, gain: 0, id: 0 })
  useEffect(() => {
    if (value === settled.value) return
    const timeout = setTimeout(() => setSettled(({ value: before, id }) => ({ value, gain: value - before, id: id + 1 })), settleTime)
    return () => clearTimeout(timeout)
  }, [value, settled.value])
  return settled
}
