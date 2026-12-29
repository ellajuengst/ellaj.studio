const IMAGES = `${import.meta.env.BASE_URL}projects/a-look-into-the-world-of-avatar`

export const worldOfAvatar = {
  slug: 'a-look-into-the-world-of-avatar',
  title: 'A Look Into the World of Avatar',
  summary: 'An infographic that breaks down the structure of the world of Avatar: The Last Airbender.',
  disciplines: ['infographic', 'illustration', 'graphic-design'],
  tools: ['Adobe Illustrator', 'Adobe Photoshop'],
  links: [],
  listTitle: 'the world of avatar',
  closeUp: `${IMAGES}/close-up.webp`,
  preview: `${IMAGES}/preview.webp`,
  square: `${IMAGES}/square.webp`,
  cover: {
    src: `${IMAGES}/poster.webp`,
    alt: 'The world of Avatar infographic as a poster, hanging from wooden bars on a sunlit green wall.',
    width: 1600,
    height: 1200,
    isSmall: true,
  },
  sections: [
    {
      image: {
        src: `${IMAGES}/cover.webp`,
        fullSize: `${IMAGES}/full-size.webp`,
        alt: 'An infographic built around a map of the four nations. Illustrations of a palace, a temple, a walled city and an ice fortress surround it, with sections on influences, the spirit world, bending and animals.',
        width: 2400,
        height: 1565,
      },
    },
  ],
}
