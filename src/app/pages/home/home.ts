import { Component } from '@angular/core';

// TODO: secciones de la landing (portada, cifras, eventos, noticias, galería, proyectos, merch, redes).
@Component({
  selector: 'app-home',
  template: `
    <section class="placeholder">
      <h1 i18n="@@home.title">El latido de ARMY en España</h1>
    </section>
  `,
  styles: `
    .placeholder {
      padding: 6rem 5rem;
      background: var(--purple-900);
      color: var(--white);
    }
    h1 {
      margin: 0;
      font-family: var(--font-display);
      font-size: 3.5rem;
      font-weight: 500;
    }
  `,
})
export class Home {}
