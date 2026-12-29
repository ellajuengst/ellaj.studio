const IMAGES = `${import.meta.env.BASE_URL}projects/one-sudden-turn`

export const oneSuddenTurn = {
  slug: 'one-sudden-turn',
  title: 'One sudden turn.',
  summary: 'An interactive visualization of a millennium of global temperature and CO₂ change.',
  disciplines: ['development', 'data-visualization'],
  tools: ['React', 'JavaScript', 'SVG', 'Web Audio API'],
  links: [
    { label: 'view the visualization', href: 'https://ellajuengst.github.io/global-warming-visualization/' },
  ],
  listTitle: 'one sudden turn.', // for the lists on the home and work pages
  closeUp: `${IMAGES}/close-up.webp`, // for the home page
  preview: `${IMAGES}/preview.webp`, // for the work page
  square: `${IMAGES}/square.webp`,
  cover: {
    src: `${IMAGES}/overview.png`,
    alt: 'A ribbon of colored tiles winding from the year 1000 to 2099. It stays thin and green for centuries, then thickens and turns orange and deep red after 1900.',
    width: 1440,
    height: 900,
    background: '#f9f8f3', // the same as in the picture
  },
  sections: [], // the live visualization speaks for itself
}
