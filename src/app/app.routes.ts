import { Routes } from '@angular/router';
import { Layout } from './core/layout/layout';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full',
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'tags',
        loadComponent: () => import('./features/tags/tags').then((m) => m.Tags),
      },
      {
        path: 'contas',
        loadComponent: () => import('./features/contas/contas').then((m) => m.Contas),
      },
      {
        path: 'transacoes',
        loadComponent: () => import('./features/transacoes/transacoes').then((m) => m.Transacoes),
      },
    ],
  },
];
