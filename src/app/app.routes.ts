import { Routes } from '@angular/router';

// Las rutas son iguales en todos los idiomas; el idioma va en el prefijo
// (/es-ES/, /en-GB/), que lo pone el baseHref de cada compilación.
const SITE = 'ARMY España';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: $localize`:@@route.home:ARMY España · Comunidad de fans de BTS`,
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  { path: 'quienes-somos', pathMatch: 'full', redirectTo: 'quienes-somos/organizacion' },
  {
    path: 'quienes-somos/organizacion',
    title: $localize`:@@route.organization:La organización` + ` · ${SITE}`,
    loadComponent: () => import('./pages/organization/organization').then((m) => m.Organization),
  },
  {
    path: 'quienes-somos/bts',
    title: `BTS · ${SITE}`,
    loadComponent: () => import('./pages/bts/bts').then((m) => m.Bts),
  },
  {
    path: 'proyectos',
    title: $localize`:@@route.projects:Proyectos` + ` · ${SITE}`,
    loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'unete',
    title: $localize`:@@route.join:Únete a la Familia` + ` · ${SITE}`,
    loadComponent: () => import('./pages/join/join').then((m) => m.Join),
  },
  {
    path: 'mi-carnet',
    title: $localize`:@@route.memberCard:Mi carnet` + ` · ${SITE}`,
    loadComponent: () => import('./pages/member-card/member-card').then((m) => m.MemberCard),
  },
  { path: '**', redirectTo: '' },
];
