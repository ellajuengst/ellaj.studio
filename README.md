# ellaj.studio

Portfolio site of Ella Juengst, multidisciplinary visual designer. Built with React and Vite.

## Run it

```bash
npm install
npm run dev
```

The site opens at <http://localhost:5180>.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Checks that every page renders and project content is complete |
| `npm run lint` | Checks the code for mistakes |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Where things are

| Path | What's there |
|---|---|
| `src/content/` | The site's words and data: contact details, skills, disciplines, projects |
| `src/pages/` | One component per page |
| `src/components/` | Pieces shared between pages |
| `src/components/MiniTimeline/` | A small animated version of One sudden turn., with its data (not used now) |
| `src/components/CaseStudy/` | The parts of a project's page: sections, tabs, tool icons, pinned screens, zoomable images |
| `src/components/ProjectDice/` | A big dice with projects' pictures on its sides (not used now) |
| `src/assets/icons/` | The dark mode and phone menu icons, drawn from the logo's letters, and an arrow |
| `public/tab-icon.svg` | The browser tab's icon: the home page's three overlapping balls |
| `src/assets/logo/` | The logo, and two small marks: a die (`mark-dice.svg`, in the corner of each page) and an e (`mark.svg`, not used now) |
| `src/components/LineJourney/` | The line that leads from the home page to the work page |
| `src/components/HomeScene/` | The home page's scrolling drawing, from the logo to the contact details |
| `src/components/AboutScene/` | The about page's drawing, with its line in `squiggle.js` |
| `src/components/AboutStory/` | The rest of the about page, with the lines around its text in `curves.js`, and the taped-on photo |
| `src/components/ContactDetails.jsx` | The contact table at the end of the home and about pages |
| `src/routes.jsx` | Which URL shows which page |
| `src/styles/tokens.css` | Colors, fonts and spacing: start here for the branding |
| `src/highlight.js` | Fits the highlight on hovered links to their letters |
| `src/theme.js` | Light and dark mode |
| `src/styles/theme-shade.css` | The shade animation between them |
| `src/styles/global.css` | Base styles for plain HTML elements |
| `public/projects/` | Project images, one folder per project |

A component's own styles sit next to it, in `ComponentName.module.css`.

## Add a project

1. Put its images in `public/projects/<slug>/`, with a 1280 × 1120 close-up for the home page's list.
2. Copy `src/content/projects/float.js` to `<slug>.js` and edit it. Discipline ids come from `src/content/disciplines.js`.
3. Add it to the list in `src/content/projects/index.js`, and to `FEATURED_PROJECTS` there to show it on the home page. If it isn't on the home page, give it a `color` (`graphic` is red, `digital` pink, `branding` blue).

Each section can have any of these (`float.js` uses most of them):

| Field | What it shows |
| --- | --- |
| `heading` | A title. `note` and `paragraphs` need one |
| `note` | A quieter line below the heading |
| `paragraphs` | Text. `{{Words in double braces}}` are bold and in the project's color |
| `isBoxed` | `true` puts the text on a soft gray card |
| `quote` | One important sentence, set apart |
| `list` | A list. `isNumbered` numbers it |
| `columns` | Cards side by side, each with a `heading`, and `text` or a `list` |
| `tabs` | A numbered list to choose from. Each tab has a `label`, and a `list`, `columns`, an `image` (with `pins`, or `fullSize`), or a `photo` with a `note` and `text` |
| `image` | A wide image. With `fullSize`, it opens in a viewer to zoom in |

Its card and its page at `/work/<slug>` are made from that file.

## Hosting

The site is made for GitHub Pages: `.github/workflows/deploy.yml` tests, builds and publishes it after every push to `main`. It works out which folder the site is in by itself, so it also works with a domain of its own.

The site is a single-page app, so any other host must serve `index.html` for every path. Otherwise links straight to pages such as `/about` return a 404.
