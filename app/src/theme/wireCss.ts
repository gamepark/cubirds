import { wire } from './colors'

const toUrl = (svg: string) => `url('data:image/svg+xml,${encodeURIComponent(svg).replace(/'/g, '%27')}')`

/** The barbed wire that crosses all the cards */
export const wireImage = toUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 14"><g fill="none" stroke="${wire}" stroke-linecap="round"><path d="M0 7H160" stroke-width="2.4"/><path d="M74 2L80 12M82 2L76 12M88 3L84 11M70 3L74 11" stroke-width="1.8"/></g></svg>`
)
