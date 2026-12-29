const TAILS = /[gjpqy@(),;]/i // characters that reach below the line

/**
 * Marks links whose text has nothing below the line when they're pointed at, so that
 * their highlight can stop right below the text (see global.css).
 */
export function fitHighlights() {
  document.addEventListener('pointerover', ({ target }) => {
    const link = target.closest?.('a')
    link?.toggleAttribute('data-no-tails', !TAILS.test(link.textContent))
  })
}
