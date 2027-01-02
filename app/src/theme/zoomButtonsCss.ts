import { css } from '@emotion/react'
import { cloud, cloudShade, disabled, mist, navy, softShadow } from './colors'
import { landscapePhone } from './media'

/** Two clouds under the piles, on the same axis. The horizontal table is as high as the screen: 1vh is 1em of the table, 230 wide at most */
export const zoomButtonsCss = css`
  top: 68vh;
  left: calc(max(0px, (100vw - 230vh) / 2) + 8vh);
  gap: 1.3vh;
  transform: translateX(-50%) translateZ(100em);

  && > button {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.1em;
    height: 2.1em;
    border: none;
    background: linear-gradient(${cloud}, ${cloudShade});
    box-shadow:
      0 0.14em 0 ${disabled},
      0 0.3em 0.5em ${softShadow};
    color: ${navy};
    font-size: 2.6vh;
    filter: none;
    cursor: pointer;

    &:hover:not(:disabled) {
      background: ${cloud};
    }

    &:active:not(:disabled) {
      background: ${mist};
    }

    &:focus-visible {
      outline: 0.14em solid ${navy};
      outline-offset: 0.12em;
    }

    &:disabled {
      box-shadow: none;
      color: ${disabled};
      cursor: default;
    }

    /* A finger needs more */
    ${landscapePhone} {
      font-size: 3.3vh;

      &::after {
        content: '';
        position: absolute;
        inset: -0.65em -0.2em;
      }
    }
  }
`
