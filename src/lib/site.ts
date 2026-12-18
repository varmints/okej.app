export interface SiteConfig {
  /** Name in titles, the header and structured data. */
  name: string;
  /** Origin of the production site, without a trailing slash. */
  url: string;
  /**
   * Author's name on the about card and in structured data. While it is empty, the site speaks
   * as okej.app and names no one.
   */
  authorName: string;
  /** Contact address shown on the site. */
  email: string;
  /** GitHub profile URL. While it is empty, the site shows no GitHub link. */
  github: string;
  /** Instagram profile URL shown in the contact section. */
  instagram: string;
  /** LinkedIn profile URL. While it is empty, the site shows no LinkedIn link. */
  linkedin: string;
}

export const site: SiteConfig = {
  name: 'okej.app',
  url: 'https://okej.app',
  authorName: 'Kamil Morkisz',
  email: 'support@okej.app',
  github: 'https://github.com/varmints',
  instagram: 'https://www.instagram.com/foto.tfurca/',
  linkedin: 'https://www.linkedin.com/in/kamil-morkisz/',
};
