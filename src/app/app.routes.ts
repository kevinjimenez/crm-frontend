import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'router-planner',
    loadChildren: () => import('./route-planner/router-planner.routes').then((m) => m.routes),
  },
];
