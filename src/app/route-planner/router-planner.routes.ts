import { Routes } from '@angular/router';
import { RouterPlannerLayout } from './layouts/router-planner-layout';
import { RouteLoader } from './pages/route-loader/route-loader';
import { RouteManager } from './pages/route-manager/route-manager';

export const routes: Routes = [
  {
    path: '',
    component: RouterPlannerLayout,
    children: [
      {
        path: 'route-loader',
        component: RouteLoader,
      },
      {
        path: 'route-manager',
        component: RouteManager,
      },
    ],
  },
];
