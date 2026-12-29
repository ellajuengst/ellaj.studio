const EMAIL = 'ellajuengst@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/ella-juengst/'
const INSTAGRAM = 'https://www.instagram.com/ellaj.studio/'

/** Site-wide facts: name, contact details and social links. */
export const SITE = {
  name: 'ellaj.studio',
  designer: 'Ella Juengst',
  role: 'Multidisciplinary visual designer',
  tagline: 'a multidisciplinary visual designer specializing in graphic design, digital products, and branding.',
  // At the end of the home and about pages, and in the other pages' footer.
  // The colors are the ones named --color-... in styles/tokens.css.
  contact: [
    { label: 'email', color: 'graphic', text: EMAIL, href: `mailto:${EMAIL}` },
    { label: 'linkedin', color: 'digital', text: 'ella-juengst', href: LINKEDIN },
    { label: 'instagram', color: 'branding', text: '@ellaj.studio', href: INSTAGRAM },
  ],
}
