import { Component, LOCALE_ID, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { SITE_LOCALES } from '../../core/i18n.config';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private readonly router = inject(Router);
  protected readonly localeId = inject(LOCALE_ID);
  protected readonly locales = SITE_LOCALES;

  /** Ruta actual sin prefijo de idioma, para enlazar la misma página en el otro idioma. */
  protected readonly currentPath = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /**
   * Cada idioma es una compilación distinta, así que el cambio de idioma es un
   * enlace normal (<a href>) que recarga la página, no un routerLink.
   */
  protected hrefFor(subPath: string): string {
    return `/${subPath}${this.currentPath()}`;
  }
}
