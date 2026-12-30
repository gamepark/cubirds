import { useTranslation } from 'react-i18next'

/** The steps where nobody has anything to decide */
export const RefillRowHeader = () => <>{useTranslation().t('header.refill', 'New birds land on the row')}</>
export const EndRoundHeader = () => <>{useTranslation().t('header.round.end', 'End of the round: the hands are discarded')}</>
export const NewRoundHeader = () => <>{useTranslation().t('header.round.new', 'New round: 8 cards for each player')}</>
