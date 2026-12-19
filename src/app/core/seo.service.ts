import { DOCUMENT, Injectable, LOCALE_ID, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { DEFAULT_LOCALE, SITE_LOCALES, SITE_URL } from './i18n.config';

/**
 * Mantiene en <head> las etiquetas SEO multidioma de la página actual:
 * - <link rel="canonical"> hacia la versión del idioma actual.
 * - <link rel="alternate" hreflang="..."> para cada idioma, más x-default.
 * Se ejecuta también en SSR/prerender, así que las etiquetas van en el HTML servido.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly localeId = inject(LOCALE_ID);

  init(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.updateLinks(e.urlAfterRedirects));
  }

  private updateLinks(url: string): void {
    const path = url.split(/[?#]/)[0];
    const head = this.document.head;
    head.querySelectorAll('link[data-seo]').forEach((el) => el.remove());

    const current = SITE_LOCALES.find((l) => l.code === this.localeId) ?? SITE_LOCALES[0];
    this.addLink('canonical', localizedUrl(current.subPath, path));

    for (const locale of SITE_LOCALES) {
      this.addLink('alternate', localizedUrl(locale.subPath, path), locale.code);
    }
    const fallback = SITE_LOCALES.find((l) => l.code === DEFAULT_LOCALE)!;
    this.addLink('alternate', localizedUrl(fallback.subPath, path), 'x-default');
  }

  private addLink(rel: string, href: string, hreflang?: string): void {
    const link = this.document.createElement('link');
    link.setAttribute('rel', rel);
    link.setAttribute('href', href);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    link.setAttribute('data-seo', '');
    this.document.head.appendChild(link);
  }
}

function localizedUrl(subPath: string, path: string): string {
  return `${SITE_URL}/${subPath}${path === '/' ? '/' : path}`;
}
