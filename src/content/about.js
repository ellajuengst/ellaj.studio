/**
 * The about page's words. The dots are on the line in components/AboutScene/squiggle.js:
 * wide and narrow are their places [x, y] in its two versions. \n starts a new line.
 */
export const ABOUT = {
  title: 'my path to design\nwas not a\nstraight\nshot.',
  ending: 'but,\ni see that as\none of my strengths!',
  start: { label: 'born', wide: [445, 170], narrow: [150, 225] },
  end: { label: 'now', wide: [1106, 825], narrow: [584, 1115] },

  // In the order they happened, from birth to now. The text shows on hover, at the
  // noteAt side of the line (see AboutScene.module.css). A dot without text is only a dot.
  milestones: [
    { text: 'started art classes as an 8 year old', wide: [633, 336], narrow: [191, 578], noteAt: 'top' },
    { text: 'began my time at UNC Chapel Hill feeling very undecided in my major', wide: [697, 397], narrow: [244, 627], noteAt: 'top' },
    { text: 'discovered computer science!', wide: [598, 620], narrow: [112, 857], noteAt: 'left' },
    { text: 'supplemented my CS degree with design classes in the journalism school', wide: [794, 544], narrow: [310, 750], noteAt: 'left' },
    { text: 'began my career as a software engineer!', wide: [972, 467], narrow: [493, 644], noteAt: 'right' },
    { text: 'something missing... a creative outlet', wide: [884, 735], narrow: [362, 916], noteAt: 'bottomRight' },
    { text: 'pursued design courses and projects outside of work', wide: [994, 666], narrow: [478, 829], noteAt: 'lowerRight' },
  ],

  // Below the drawing.
  // The colors are the ones named --color-... in styles/tokens.css.
  greeting: [{ text: 'Hi there! My name is ' }, { text: 'Ella Juengst', color: 'graphic' }, { text: '.' }],
  intro: [
    'Growing up, I always understood the world through visuals. To fully grasp something, I had to see it: write it out, put it on paper, draw a representation. My brain works as a designer, even if I don’t want it to!',
    'Now, I use design to tell stories, build brands, and to share a different view of the world. I bring an engineering background to my design practice, with experience working on many different parts of the product design & development lifecycle.',
  ],
  principlesTitle: [
    { text: 'There are many guiding principles in my design process, but the ' },
    { text: 'three', color: 'graphic' },
    { text: ' that matter the most to me are:' },
  ],
  principles: [
    { name: 'purpose', color: 'graphic', text: 'we create real impact when there’s a clear reason behind every decision.' },
    { name: 'usability', color: 'digital', text: 'a design is only successful if people can understand it.' },
    { name: 'polish', color: 'branding', text: 'every pixel matters when creating a sense of harmony and unity.' },
  ],
  quote: [
    { text: 'design', color: 'graphic' },
    { text: ' is how I ' },
    { text: 'think', color: 'digital' },
    { text: ', and I know what it takes to turn a concept into a functional, beautiful ' },
    { text: 'product', color: 'branding' },
    { text: '.' },
  ],
}
