import { useCallback, useLayoutEffect } from 'react'
import { useHurryOnScroll } from './useIntro'

const LOGO_WIDTH = 1196 // in the SVG's own units
const HURRIED_SPEED = 5

// The order the SVG's paths drop in. Each dot lands after the letter it sits on.
const DROP_ORDER = [0, 1, 2, 3, 5, 4, 6, 7, 8, 9, 11, 10, 12]

// These match the drop animation in FloatingLogo.module.css.
const STAGGER_MS = 110
const DROP_MS = 750
export const ALL_LETTERS_MS = STAGGER_MS * (DROP_ORDER.length - 1) + DROP_MS

/** Prepares each letter for the drop animation: its turn, and how far it falls. */
export function useDroppingShapes(wrapperRef) {
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    const { bottom, width } = wrapper.getBoundingClientRect()
    // From just above the window, in the SVG's units.
    wrapper.style.setProperty('--drop-from', `${(-bottom * LOGO_WIDTH) / width}px`)

    const paths = wrapper.querySelectorAll('path')
    DROP_ORDER.forEach((pathIndex, turn) => {
      paths[pathIndex].style.setProperty('--drop-delay', `${turn * STAGGER_MS}ms`)
    })
  }, [wrapperRef])

  const hurry = useCallback(() => {
    for (const animation of wrapperRef.current.getAnimations({ subtree: true })) {
      animation.updatePlaybackRate(HURRIED_SPEED)
    }
  }, [wrapperRef])
  useHurryOnScroll(hurry)
}
