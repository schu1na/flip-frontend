import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { Tags } from './features/tags/tags';
import { Contas } from './features/contas/contas';
import { Transacoes } from './features/transacoes/transacoes';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    children: [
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
