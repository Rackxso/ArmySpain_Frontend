import { Component } from '@angular/core';
import { PageHero } from '../../layout/page-hero/page-hero';

// TODO: carnet de socio que se gira al pulsarlo.
@Component({
  selector: 'app-member-card',
  imports: [PageHero],
  template: `
    <app-page-hero
      i18n-title="@@memberCard.hero.title"
      title="Mi carnet"
      i18n-subtitle="@@memberCard.hero.subtitle"
      subtitle="Tu tarjeta de socio de ARMY España."
    />
  `,
})
export class MemberCard {}
