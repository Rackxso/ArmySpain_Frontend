import { Component, input } from '@angular/core';

/** Cabecera morada con título y subtítulo, común a las páginas interiores. */
@Component({
  selector: 'app-page-hero',
  template: `
    <section class="hero">
      <h1>{{ title() }}</h1>
      @if (subtitle()) {
        <p>{{ subtitle() }}</p>
      }
    </section>
  `,
  styles: `
    .hero {
      padding: 4rem 5rem 4.5rem;
      background: var(--purple-900);
      color: var(--white);
      text-align: center;
    }
    h1 {
      margin: 0 0 0.75rem;
      font-family: var(--font-display);
      font-size: 2.5rem;
      font-weight: 500;
    }
    p {
      margin: 0;
      color: var(--lavender-100);
    }
  `,
})
export class PageHero {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
