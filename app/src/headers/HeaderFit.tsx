import { css } from '@emotion/react'
import { FC, PropsWithChildren, useEffect, useRef } from 'react'
import { headerFitVariable } from '../theme/headerFit'

/** Under it, the text cannot be read any more */
const minFit = 0.85
const step = 0.05

const isOverflowing = ({ scrollHeight, clientHeight, scrollWidth, clientWidth }: Element) => scrollHeight > clientHeight + 1 || scrollWidth > clientWidth + 1

/** Around the header: a sentence that is too long, whatever the language, gets smaller with its buttons until nothing is cut */
export const HeaderFit: FC<PropsWithChildren> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = ref.current
    const bar = box?.firstElementChild
    if (!box || !bar) return
    const fit = () => {
      const title = box.querySelector('h1')
      if (!title) return
      let value = 1
      box.style.removeProperty(headerFitVariable)
      while (isOverflowing(title) && value > minFit) {
        value -= step
        box.style.setProperty(headerFitVariable, value.toFixed(2))
      }
    }
    fit()
    const texts = new MutationObserver(fit)
    texts.observe(box, { childList: true, characterData: true, subtree: true })
    // The bar, never the title: its size changes with the text
    const sizes = new ResizeObserver(fit)
    sizes.observe(bar)
    return () => {
      texts.disconnect()
      sizes.disconnect()
    }
  }, [])

  return (
    <div ref={ref} css={boxCss}>
      {children}
    </div>
  )
}

/** It has no box of its own: the header stays where it is */
const boxCss = css`
  display: contents;
`
