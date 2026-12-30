import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Tags } from './features/tags/tags';
import { Contas } from './features/contas/contas';
import { Transacoes } from './features/transacoes/transacoes';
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
        component: Dashboard,
      },
      {
        path: 'tags',
        component: Tags,
      },
      {
        path: 'contas',
        component: Contas,
      },
      {
        path: 'transacoes',
        component: Transacoes,
      },
    ],
  },
];
