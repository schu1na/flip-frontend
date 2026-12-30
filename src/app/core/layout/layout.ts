import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ItemMenu } from '../models/item-menu';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
  standalone: true,
})
export class Layout {
  public menu: ItemMenu[] = [
    {
      label: 'Dashboard',
      route: 'dashboard',
      icon: 'bi-columns-gap',
    },
    {
      label: 'Contas',
      route: 'contas',
      icon: 'bi-wallet2',
    },
    {
      label: 'Transações',
      route: 'transacoes',
      icon: 'bi-cash',
    },
    {
      label: 'Tags',
      route: 'tags',
      icon: 'bi-tags',
    },
  ];

  public painelAberto = signal(false);

  public alternarPainel(): void {
    this.painelAberto.update((aberto) => !aberto);
  }

  public fecharPainel(): void {
    this.painelAberto.set(false);
  }
}
