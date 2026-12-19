import { Component } from '@angular/core';
import { PageHero } from '../../layout/page-hero/page-hero';

// TODO: submenú, fichas de miembros, selector y línea temporal.
@Component({
  selector: 'app-bts',
  imports: [PageHero],
  template: `
    <app-page-hero
      i18n-title="@@about.hero.title"
      title="¿Quiénes somos?"
      i18n-subtitle="@@about.hero.subtitle"
      subtitle="Conoce la comunidad ARMY España y el grupo que nos une."
    />
  `,
})
export class Bts {}
