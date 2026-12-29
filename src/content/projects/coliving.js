const IMAGES = `${import.meta.env.BASE_URL}projects/coliving-during-covid`

export const coliving = {
  slug: 'coliving-during-covid',
  title: 'Coliving',
  summary: 'A concept app that helps college students find roommates who share their COVID-19 safety views.',
  disciplines: ['ux-design'],
  tools: ['Adobe XD'],
  links: [],
  listTitle: 'coliving',
  color: 'digital',
  preview: `${IMAGES}/preview.webp`,
  cover: {
    src: `${IMAGES}/cover.webp`,
    alt: 'Pencil sketches of six phone screens for setting up a profile, with arrows and notes around them.',
    width: 1560,
    height: 1231,
    background: '#fff',
  },
  sections: [
    {
      heading: 'Overview',
      isBoxed: true,
      paragraphs: [
        'This app helps college students find roommates who share similar opinions regarding COVID-19 safety protocols. With their new or current roommates, users can build and customize contracts from recommended templates.',
      ],
    },
    {
      heading: 'Problem statement',
      paragraphs: [
        'Throughout the COVID-19 pandemic, my housemates and I have struggled to discuss and create mutually agreed upon rules regarding social distancing and COVID-19 precautions. With many different comfort levels regarding risk, arguments can easily occur. Beyond negotiating with current housemates, I know many students who have struggled to find new roommates who practice similar COVID safety protocols.',
      ],
    },
    {
      heading: 'The question',
      quote: 'How can we manage and maintain healthy relationships when individuals (sharing a living space) have different opinions or comfort levels regarding COVID safety measures and risk?',
    },
    {
      heading: 'Purpose',
      paragraphs: [
        'The purpose of this app is to streamline the process of communicating one’s COVID safety preferences when searching for a new roommate, and it also serves as a place to build safety agreements between current housemates. The app not only provides a safer environment for college students to find a new roommate, but it also removes the need to ask uncomfortable questions.',
      ],
    },
    {
      heading: 'UX strategy',
      isNumbered: true,
      list: [
        'When building their profile, users must confirm they have read and understood the {{CDC guidelines}}, as the app does not endorse any behavior that conflicts with the CDC recommendations.',
        'Users then complete a {{“Personal Risk Evaluation”}} to determine if they have any preexisting conditions, and a {{“Comfort Assessment,”}} to determine their risk tolerance.',
        'As everyone has different levels of comfort, users will use a {{slider}} to select where exactly they fall on the spectrum from “Not at All Comfortable” to “Totally Comfortable” for activities with varying levels of exposure risk.',
        'After submitting their information, users will be placed into one of three categories: {{Low, Medium, and High Risk Tolerance}}.',
        'An individual’s Risk Tolerance is indicated on their {{public profile}}, so other users can find people with similar comfort levels in the search pages.',
        'The contract building section of the app uses the information from the users’ initial surveys to create a {{baseline contract}} that compromises between each user’s responses. If users have different ideas regarding safety, the app will tend to favor users with lower risk tolerance when creating the contract.',
        'Users can {{edit their generated contract}} to more specifically fit their needs by adding, removing, or changing guidelines.',
      ],
    },
    {
      heading: 'Customer segment',
      note: 'Business strategy',
      paragraphs: [
        'Research suggests that this app would be used by college students who are currently struggling to navigate relationships within their living situation or are looking for new roommates during the COVID-19 pandemic. It targets individuals who may have differing opinions about COVID-19 safety measures from their roommates or those who struggle to initiate uncomfortable conversations.',
      ],
    },
    {
      heading: 'Value proposition',
      note: 'Business strategy',
      paragraphs: [
        'This app looks to ease social and health related stress caused by the COVID-19 pandemic through streamlining communication about safety and quarantine guidelines within households and helping users find new roommates with similar tolerances of risk.',
      ],
    },
    {
      heading: 'Competitive analysis',
      columns: [
        {
          heading: 'Facebook',
          text: 'Facebook Groups provide a platform for college students to connect with classmates to find potential roommates. It allows for easy messaging, and it also includes the benefit of tagging other users in posts. However, Facebook Groups were not designed for the purpose of connecting roommates, so there are no specialized tools. While users may sometimes mention their preferred COVID-19 safety measures, there is no contract builder or user matching based on risk tolerance.',
        },
        {
          heading: 'Roomster',
          text: 'Roomster is an app that allows users to search for houses, rooms, and roommates in a particular area. The app provides LinkedIn verification of other users. However, it is not specific to university students which could pose some safety risks for college students looking for another person to live with. There is also no reference to COVID-19 safety measures or way to specify one’s preferences.',
        },
        {
          heading: 'Roomi',
          text: 'Roomi is also an app that allows users to look for both potential roommates and rooms to rent. It provides the price ranges of other users so a user knows if someone would be a good financial match for them. It also provides roommate preferences such as cleaning, smoking, and guests. However, similar to Roomster, there is no place to specify preferences regarding COVID-19 protocols.',
        },
      ],
    },
    {
      heading: 'Wireframes',
      tabs: [
        {
          label: 'Iteration 1',
          image: {
            src: `${IMAGES}/sketches.webp`,
            fullSize: `${IMAGES}/sketches-full-size.webp`,
            alt: 'Pencil sketches of the sign up steps, menu and roommate search on phone screens, with notes and arrows.',
            width: 2000,
            height: 1449,
          },
          listTitle: 'notes',
          list: [
            'Users indicated that “Risk Tolerance” was a better phrase to describe what is currently labelled as “Risk Indicator.”',
            'Users appreciated the slider as it allows for users to indicate their exact feeling about a particular situation rather than having to choose from limited options.',
            'Users preferred their answers to specific questions to not be displayed on their public profile, as it is not clear that these responses will be published when filling out the assessment.',
            'The sign up page requires users to sign in with their university email and verification.',
          ],
        },
        {
          label: 'Iteration 2',
          image: {
            src: `${IMAGES}/wireframes-2.webp`,
            fullSize: `${IMAGES}/wireframes-2-full-size.webp`,
            alt: 'Fourteen gray phone screens on black, from signing up to signing a contract, with red arrows between some.',
            width: 2000,
            height: 1115,
          },
          listTitle: 'notes',
          list: [
            'Users indicated that the “Find Roommate” page should have an option to view each of the people in an expanded card view and swipe through the cards to view more.',
            'The gray circles represent buttons that take users to the next page in a series.',
            'Menu button causes the menu page to slide overlay from the right.',
            'Users also specified that the “Find Roommate” page should include a search bar.',
            'When building a contract, users are provided with different baseline contracts based on their preferences or whether they clicked Low, Medium, or High Risk Tolerance. However, each section on the template is prefaced with the CDC recommended guidelines for that category.',
          ],
        },
        {
          label: 'Iteration 3',
          image: {
            src: `${IMAGES}/wireframes-3.webp`,
            fullSize: `${IMAGES}/wireframes-3-full-size.webp`,
            alt: 'Five gray phone screens on black: finding a roommate, one person’s card, messages, a conversation, and the risk evaluation.',
            width: 2000,
            height: 803,
          },
          listTitle: 'notes',
          list: [
            'Search bar was added for convenient searching of other users’ names or locations',
            'Square buttons that render the expanded card view for each different section (Recommended, Near You, Similar Comfort Level) were added. Additionally, a user can click on another individual’s thumbnail to view more details about that user in card view.',
            'Card view was designed to include the most important information about each user, including name, location, age, bio, and Risk Tolerance.',
            'The message pages were added with a simple, clean interface inspired by popular messaging apps.',
            'Check boxes were added to the “Personal Risk Evaluation” page to make it clear how users should interact with each item.',
          ],
        },
      ],
    },
  ],
}
