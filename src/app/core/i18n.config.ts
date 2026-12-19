/**
 * Idiomas publicados. Cada uno se compila por separado y se sirve en su subruta
 * (/es-ES/, /en-GB/). Debe coincidir con "i18n" en angular.json.
 */
export interface SiteLocale {
  /** Código BCP 47, igual que en angular.json y que el atributo hreflang. */
  code: string;
  /** Subruta donde se sirve esta versión. */
  subPath: string;
  /** Nombre del idioma escrito en ese mismo idioma (para el selector). */
  label: string;
}

export const SITE_LOCALES: readonly SiteLocale[] = [
  { code: 'es-ES', subPath: 'es-ES', label: 'Español' },
  { code: 'en-GB', subPath: 'en-GB', label: 'English' },
];

/** Idioma de x-default en hreflang (el que se ofrece si no encaja ninguno). */
export const DEFAULT_LOCALE = 'es-ES';

/**
 * URL pública del sitio, sin barra final. Google exige URLs absolutas en
 * hreflang y canonical.
 * TODO: sustituir por el dominio definitivo.
 */
export const SITE_URL = 'https://www.armyspain.es';
