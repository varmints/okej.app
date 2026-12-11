import type { PageMeta } from '#lib/seo';

declare global {
  namespace App {
    interface PageData {
      /** Title, description, language versions and structured data of the page (#lib/seo). */
      meta?: PageMeta;
    }
  }
}

export {};
