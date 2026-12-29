import { SITE } from '../content/site'

/** Sets the browser tab's title. React moves <title> into the document head. */
export function PageTitle({ children }) {
  return <title>{children ? `${children} | ${SITE.name}` : `${SITE.name} | ${SITE.role}`}</title>
}
