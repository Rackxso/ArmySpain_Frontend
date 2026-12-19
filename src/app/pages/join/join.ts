import { Component } from '@angular/core';
import { PageHero } from '../../layout/page-hero/page-hero';

// TODO: formulario de registro.
@Component({
  selector: 'app-join',
  imports: [PageHero],
  template: `
    <app-page-hero
      i18n-title="@@join.hero.title"
      title="Únete a la Familia"
      i18n-subtitle="@@join.hero.subtitle"
      subtitle="Crea tu cuenta y forma parte de ARMY España."
    />
  `,
})
export class Join {}
