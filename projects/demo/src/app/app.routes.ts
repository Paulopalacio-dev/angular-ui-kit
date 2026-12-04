import type { Routes } from '@angular/router';

/**
 * Thin routing layer: mounts page components imported exclusively through module barrels.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@demo/modules/showcase').then((m) => m.ButtonSpecimenPageComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
