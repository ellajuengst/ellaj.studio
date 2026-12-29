const IMAGES = `${import.meta.env.BASE_URL}projects/olivia-rodrigo`

export const oliviaRodrigo = {
  slug: 'olivia-rodrigo',
  title: 'Olivia Rodrigo',
  summary: 'An illustrated infographic on Olivia Rodrigo and her album Sour.',
  disciplines: ['infographic', 'illustration', 'graphic-design'],
  tools: ['Adobe Illustrator', 'Adobe Photoshop'],
  links: [],
  listTitle: 'olivia rodrigo infographic',
  color: 'graphic',
  closeUp: `${IMAGES}/close-up.webp`,
  preview: `${IMAGES}/preview.webp`,
  cover: {
    src: `${IMAGES}/poster.webp`,
    alt: 'The Olivia Rodrigo infographic as a poster, taped to a pink wall with light through blinds.',
    width: 1600,
    height: 1200,
    isSmall: true,
  },
  sections: [
    {
      image: {
        src: `${IMAGES}/cover.webp`,
        fullSize: `${IMAGES}/full-size.webp`,
        alt: 'A purple and blue infographic with a painting of Olivia Rodrigo leaning on a stool. Around it are three of her outfits, bubbles sized by song streams, and a bar chart of the most streamed albums of 2021.',
        width: 2400,
        height: 1565,
      },
    },
  ],
}
