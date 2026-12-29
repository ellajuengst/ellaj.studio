const IMAGES = `${import.meta.env.BASE_URL}projects/techhub`

export const techHub = {
  slug: 'techhub',
  title: 'TechHub',
  summary: 'Making education more affordable and accessible in the digital age.',
  disciplines: ['ux-design'],
  tools: ['Adobe Illustrator', 'Adobe XD'],
  links: [],
  listTitle: 'techhub',
  color: 'branding',
  closeUp: `${IMAGES}/close-up.webp`,
  preview: `${IMAGES}/preview.webp`,
  cover: {
    src: `${IMAGES}/cover.webp`,
    alt: 'The TechHub home page on a laptop, with its green triangle logo and the words “Welcome to techHub!”',
    width: 2000,
    height: 1240,
    background: '#fff',
  },
  sections: [
    {
      heading: 'The problem',
      paragraphs: ['Information is inexpensive, but formal education is expensive.'],
    },
    {
      heading: 'The question',
      quote: 'How can we make education more affordable and accessible in the digital age?',
    },
    {
      heading: 'Key research notes',
      note: 'Qualitative data was collected from college students of a variety of backgrounds and disciplines.',
      isNumbered: true,
      list: [
        '100% of interviewees state they use Youtube for educational purposes or to supplement their course instruction.',
        'Users use Youtube to supplement their class material but they dislike the amount of time they must spend searching.',
        'Users wish there was an easier way to organize videos into playlists or curriculum.',
        'Technology-related majors tend to use Youtube more for practice and learning than humanities or life sciences.',
      ],
    },
    {
      heading: 'Journey map',
      image: {
        src: `${IMAGES}/journey-map.svg`,
        fullSize: `${IMAGES}/journey-map.svg`,
        alt: 'A journey map of using YouTube to learn about a tech related field. Twelve steps rise and fall between positive and negative, from access to lots of free content, to becoming distracted by videos that aren’t educational.',
        width: 1596,
        height: 575,
      },
    },
    {
      heading: 'Key pain points',
      note: 'Determined from user journey map.',
      isNumbered: true,
      list: [
        'Due to high volume, users don’t know what videos to watch.',
        'Users become easily distracted by non-educational videos.',
        'Users can only access Youtube videos while connected to internet.',
      ],
    },
    {
      heading: 'Personas',
      tabs: [
        {
          label: 'Alli',
          note: 'Female, 21',
          text: 'Alli graduated high school in 2020, and she is struggling to figure out what she wants to do for her career and future. She considered going to college, but the steep costs and the negative impacts of COVID-19 on her family would make paying for university very challenging. She knows she has an interest in technology after taking an Introductory Computer Science class in high school. She has tried to do some self teaching on Youtube, but she is struggling to stay accountable and know what topics to learn next.',
          photo: { src: `${IMAGES}/alli.webp`, alt: 'A woman with long, dark, curly hair in front of a red wall.', width: 640, height: 640 },
        },
        {
          label: 'Tom',
          note: 'Male, 39',
          text: 'Tom went to university in his 20s and achieved a degree in Aerospace Engineering. He worked as an engineer for the past 15 years. While he enjoyed his job at first, over the years he has realized engineering is not his passion. He has always enjoyed painting and drawing and recently heard about the upcoming field of UX design. He does not want to go back to university, but he would like to start building his UX skills so that he will be ready to make a career change without going in blind.',
          photo: { src: `${IMAGES}/tom.webp`, alt: 'A man with short hair and a beard, outdoors in evening light.', width: 640, height: 640 },
        },
        {
          label: 'Liz',
          note: 'Female, 22',
          text: 'Liz attends a college in her home state and is studying Statistics. She enjoys her major, but sometimes she feels that she is missing content from her lectures (either because she was distracted in class or the professor does not explain concepts fully). She has used Youtube in the past to supplement her lecture material, but she finds it hard to narrow down the resources and often spends lots of time finding the right videos. She feels that she sacrifices valuable studying time just trying to find resources to learn.',
          photo: { src: `${IMAGES}/liz.webp`, alt: 'A smiling woman with short hair and glasses, leaning on a car.', width: 640, height: 640 },
        },
      ],
    },
    {
      heading: 'Our goal',
      isBoxed: true,
      paragraphs: [
        'To provide a platform that utilizes the accessibility and affordability of Youtube but implements a more efficient learning environment.',
      ],
    },
    {
      heading: 'Principles and metrics',
      note: 'To guide the design process.',
      isNumbered: true,
      list: [
        '{{Structured}} → Dashboard unique to each user structured with curriculum and courses',
        '{{Intuitive}} → Implementation of recognizable Youtube UI features (2x speed, similar video player)',
        '{{Accessible}} → Free to all. Download videos. You don’t even need to make an account to watch videos.',
      ],
    },
    {
      heading: 'Competitive analysis',
      tabs: [
        {
          label: 'Youtube Learning',
          columns: [
            { heading: 'pros', list: ['Access to Youtube’s full library'] },
            { heading: 'cons', list: ['No curriculum', 'Hard to filter by subject', 'Distractions'] },
          ],
        },
        {
          label: 'Khan Academy',
          columns: [
            { heading: 'pros', list: ['Consistent lectures', 'Structured curriculum'] },
            { heading: 'cons', list: ['Only one content producer', 'No design focused videos', 'Less advanced'] },
          ],
        },
      ],
    },
    {
      heading: 'Value proposition',
      note: 'What does techHub bring to the table?',
      paragraphs: [
        'Utilizing the accessibility and affordability of Youtube, techHub provides thousands of educational videos and many different certificate tracks that can prepare anyone for a career in tech. Through working with real professionals, techHub has filtered down Youtube’s limitless (and sometimes overwhelming) content to the most useful and clear videos, so users can spend less time searching and more time learning.',
        'The content and resources to allow one to become an expert in a technology related field are out there, but users often don’t know what to study or where to look. TechHub provides that sense of direction.',
      ],
    },
    {
      heading: 'Midfidelity wireframes',
      image: {
        src: `${IMAGES}/wireframes.webp`,
        fullSize: `${IMAGES}/wireframes-full-size.webp`,
        alt: 'Gray wireframes of the home, explore, curriculum and dashboard pages, side by side.',
        width: 2200,
        height: 905,
      },
    },
    {
      heading: 'Brand palette',
      image: {
        src: `${IMAGES}/brand-palette.webp`,
        alt: 'The logo and logotype, the typefaces Adelle Sans and Open Sans, five greens and seven grays.',
        width: 2000,
        height: 1118,
      },
    },
  ],
}
