const IMAGES = `${import.meta.env.BASE_URL}projects/the-gray-wolf`

export const theGrayWolf = {
  slug: 'the-gray-wolf',
  title: 'The Gray Wolf',
  summary: 'An illustrated infographic on gray wolves, with hand-painted artwork and data visualizations.',
  disciplines: ['infographic', 'illustration', 'graphic-design'],
  tools: ['Adobe Illustrator', 'Adobe Photoshop'],
  links: [],
  listTitle: 'the gray wolf',
  closeUp: `${IMAGES}/close-up.webp`,
  preview: `${IMAGES}/preview.webp`,
  square: `${IMAGES}/square.webp`,
  cover: {
    src: `${IMAGES}/poster.webp`,
    alt: 'The gray wolf infographic as a poster in a black frame, on a gray wall with the shadows of leaves.',
    width: 1600,
    height: 1200,
    isSmall: true,
  },
  sections: [
    {
      image: {
        src: `${IMAGES}/cover.webp`,
        fullSize: `${IMAGES}/full-size.webp`,
        alt: 'A wide infographic with a large painting of a howling wolf lying in the snow. Around it are sections on the wolf’s habitat, pack, anatomy, hunting, howl, conservation and life cycle.',
        width: 2400,
        height: 1173,
      },
    },
  ],
}
