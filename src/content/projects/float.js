const IMAGES = `${import.meta.env.BASE_URL}projects/float`
const FIGMA = 'https://www.figma.com/file/04LIZIp8Bd7RXQO37S6RAi/Float-UX%2FUI-Designs?node-id=0%3A1'

export const float = {
  slug: 'float',
  title: 'Float',
  summary: 'A UX and UI revamp for a startup that rents out unused urban parking spots by the month.',
  disciplines: ['ux-design'],
  tools: ['Figma', 'Adobe Illustrator'],
  links: [{ label: 'view the designs in figma', href: FIGMA }],
  listTitle: 'float',
  color: 'branding',
  closeUp: `${IMAGES}/close-up.webp`,
  preview: `${IMAGES}/preview.webp`,
  cover: {
    src: `${IMAGES}/cover.webp`,
    alt: 'Three Float screens side by side: a home page with a car driving along a blue road, a dashboard of listings on a laptop, and the page of a parking garage.',
    width: 2540,
    height: 1040,
    background: '#fff',
  },
  sections: [
    {
      heading: 'Background',
      note: 'So, what even is Float?',
      paragraphs: [
        'Float is an innovative startup that connects homeowners, businesses, and community centers with renters looking for monthly parking. The goal of the company is to reduce wasted space in urban centers by allowing unused spots to be rented out to individuals. Float is very appealing to college students, who are looking for affordable monthly parking near campuses. Float is currently based out of three college towns: Chapel Hill, NC, Centre County, PA, and Ann Arbor, MI.',
      ],
    },
    {
      heading: 'My role',
      isBoxed: true,
      paragraphs: [
        'Float’s current site is functional, but it is neither appealing nor efficient. As {{a UX intern}}, I worked to redesign Float’s website from the ground up, in order to create a more efficient and clear interface for both renters and hosts.',
      ],
    },
    {
      heading: 'User interviews',
      paragraphs: [
        'Krupa and I conducted several user studies, in which we interviewed users about their experience with the current site. We asked them to walk through 10 different tasks on the site and observed their process and when their pain points occurred. We also polled the current Float staff, to gauge their response to the current interface.',
      ],
    },
    {
      heading: 'User stories',
      note: 'Float’s users vary from college students to older, non-student adults.',
      tabs: [
        {
          label: 'College students',
          list: [
            'As {{a college student}}, I want to find affordable monthly parking near campus, so that I can stay within my budget.',
            'As {{a college student}}, I want to filter and sort spaces by price and location, so that I can find a good fit quickly.',
            'As {{a college student}}, I want to read ratings and reviews of hosts, so that I can trust a space before I rent it.',
            'As {{a college student}}, I want to cancel or change a rental easily, so that my parking can keep up with my changing schedule.',
          ],
        },
        {
          label: 'Non-student adults',
          list: [
            'As {{a homeowner or business owner}}, I want to list an unused space in just a few steps, so that I can earn money without much effort.',
            'As {{a host}}, I want to see the status of each of my spaces, so that I know what is active, upcoming or ended.',
            'As {{a host}}, I want to message renters directly, so that I can answer questions and coordinate.',
          ],
        },
      ],
    },
    {
      heading: 'What we needed to address',
      note: 'User interviews and a site review helped us understand what needed addressing.',
      tabs: [
        {
          label: 'User experience weaknesses',
          isNumbered: true,
          list: [
            '{{Too “host-centric”}}: The site was difficult to navigate as a renter. Many features were targeted at hosts.',
            '{{Redundancy in the dashboard}}: This made it challenging for users to comprehend the data.',
            '{{Lacking a sense of direction after login}}: The site did not provide a clear course of action for new users.',
            '{{Poor data display}}: Tables were unappealing and confusing to interpret.',
            '{{Lack of a consistent navbar}}: Difficult to find relevant links to various sections of the site.',
            '{{Lacking information on users}}: Such as profile, bio, ratings.',
            '{{Limited search options}}: Users were unable to specify more details when searching for a space.',
            '{{Inefficient navigation}}: It took more effort than it should to get around the site.',
          ],
        },
        {
          label: 'User interface weaknesses',
          isNumbered: true,
          list: [
            '{{Generic and unoriginal UI components}}.',
            '{{Long paragraph texts are center aligned}}, making them difficult to read.',
            '{{Outdated look and feel}} to the site.',
            '{{Hover interactions on buttons}} are too extreme.',
          ],
        },
        {
          label: 'New feature requests from Float',
          isNumbered: true,
          list: [
            '{{Internal messaging}} between hosts and renters',
            '{{Public profile pages}} for users',
            '{{Ratings and reviews}} of hosts and users',
            '{{Cancellations}} by renters',
            '{{Subscriptions status}} for spaces (active, upcoming, ended, cancelled)',
            '{{Search filtering and sorting}} options',
            '{{Map thumbnails}}',
            '{{Host editing capabilities}} once lot is posted',
          ],
        },
      ],
    },
    {
      heading: 'Design approach',
      paragraphs: [
        'We needed to create a site that would work for people with a wide range of backgrounds, economic statuses, and availability. We settled around creating a site that prioritizes {{clarity}} and {{efficiency}}, as many college students and business owners are not likely to spend much time on a site that is confusing or hard to navigate quickly.',
        'Additionally, the Float leadership team requested the use of Ant Design System for Figma and React, which would ease the transition to code for their engineers.',
      ],
    },
    {
      heading: 'The outcome',
      note: 'These final designs were passed on to the engineering team.',
      tabs: [
        {
          label: 'New user',
          image: {
            src: `${IMAGES}/new-user.webp`,
            alt: 'A welcome page with two buttons: rent a space, and list a space.',
            width: 2000,
            height: 1194,
          },
          pins: [
            { x: 38.2, y: 47.7, text: 'Once a user logs in, there are two clear courses of action: rent or list a space.' },
          ],
        },
        {
          label: 'Dashboard',
          image: {
            src: `${IMAGES}/dashboard.webp`,
            alt: 'The dashboard, with a blue menu on the left and a table of bookings.',
            width: 2000,
            height: 1194,
          },
          pins: [
            { x: 16.5, y: 46.9, text: 'The dashboard navigation has clear section titles.' },
            { x: 75.2, y: 7.4, text: 'The top navbar allows users to switch between the search pages and the dashboard.' },
          ],
        },
        {
          label: 'Search',
          image: {
            src: `${IMAGES}/search.webp`,
            alt: 'Search results: a list of parking lots with photos and prices, beside a map of the same lots.',
            width: 2000,
            height: 1194,
          },
          pins: [
            { x: 27.3, y: 21.6, text: 'Search page filters' },
            { x: 47.4, y: 21.6, text: 'Sorting' },
            { x: 92.9, y: 40.2, text: 'Map thumbnails' },
          ],
        },
        {
          label: 'Profiles and reviews',
          image: {
            src: `${IMAGES}/profile.webp`,
            alt: 'A profile with a photo, a star rating, a short bio, and reviews below.',
            width: 2000,
            height: 1176,
          },
          pins: [
            { x: 21.5, y: 47.6, text: 'The new profile section allows users to read about the host or renter they will be working with. Users provide their name, a bio, and school or work.' },
            { x: 43.3, y: 71, text: 'The review system creates more transparency and allows users to provide their own feedback regarding working with another user.' },
          ],
        },
        {
          label: 'Messaging',
          text: 'Internal messaging.',
          image: {
            src: `${IMAGES}/messages.webp`,
            alt: 'A list of people beside a conversation in blue and gray bubbles.',
            width: 2000,
            height: 1194,
          },
        },
        {
          label: 'Cancellations',
          text: 'Rental cancellations.',
          image: {
            src: `${IMAGES}/cancellation.webp`,
            alt: 'A pop-up asking “Are you sure you want to continue?” over the page for canceling a rental.',
            width: 2000,
            height: 1194,
          },
        },
        {
          label: 'Subscription status',
          text: 'Subscription status for spaces.',
          image: {
            src: `${IMAGES}/listing.webp`,
            alt: 'The page of a parking lot: its price, how many spaces are rented, and a table of renters with a colored status for each.',
            width: 2000,
            height: 1435,
          },
        },
        {
          label: 'How to host',
          text: 'The how-to-host page.',
          image: {
            src: `${IMAGES}/how-to-host.webp`,
            alt: 'A long page about hosting: what hosts can earn, the three steps, and the services Float offers.',
            width: 1600,
            height: 3119,
          },
        },
        {
          label: 'Design palette',
          image: {
            src: `${IMAGES}/design-palette.webp`,
            alt: 'The colors, typeface, logo, illustrations, icons and buttons.',
            width: 2000,
            height: 945,
          },
          pins: [
            { x: 49.7, y: 30.5, text: 'The new palette gives the site a professional, clean feel.' },
            { x: 29.5, y: 83.6, text: 'The logo is more modern than the current logo, and it allows Float to keep the company open to future expansions from exclusively parking/car related real estate.' },
            { x: 78, y: 79.2, text: 'Small adjustments like left aligning text and adjusting hover states.' },
          ],
        },
      ],
    },
  ],
}
