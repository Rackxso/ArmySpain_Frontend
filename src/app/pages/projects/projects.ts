import { Component } from '@angular/core';
import { PageHero } from '../../layout/page-hero/page-hero';

// TODO: carrusel con zoom de proyectos.
@Component({
  selector: 'app-projects',
  imports: [PageHero],
  template: `
    <app-page-hero
      i18n-title="@@projects.hero.title"
      title="Proyectos"
      i18n-subtitle="@@projects.hero.subtitle"
      subtitle="Iniciativas de las fanbases de BTS en España."
    />
  `,
})
export class Projects {}
