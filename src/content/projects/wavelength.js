const IMAGES = `${import.meta.env.BASE_URL}projects/wavelength`

export const wavelength = {
  slug: 'wavelength',
  title: 'Wavelength',
  summary: 'An infographic for the board game Wavelength, with hand-painted illustrations.',
  disciplines: ['infographic', 'illustration', 'graphic-design'],
  tools: ['Adobe Illustrator', 'Adobe Photoshop'],
  links: [],
  listTitle: 'wavelength',
  color: 'graphic',
  preview: `${IMAGES}/preview.webp`,
  cover: {
    src: `${IMAGES}/poster.webp`,
    alt: 'The Wavelength infographic as a poster in a wooden frame, on a pale blue wall with light from a window.',
    width: 1200,
    height: 1440,
  },
  sections: [
    {
      image: {
        src: `${IMAGES}/infographic.webp`,
        fullSize: `${IMAGES}/full-size.webp`,
        alt: 'A tall orange and purple infographic with a painting of the game: a large dial in its box, with labels for each part. Above it are the rules and the history of the game.',
        width: 1400,
        height: 2164,
      },
    },
  ],
}
