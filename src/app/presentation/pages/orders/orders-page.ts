import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthStore } from '../../../application/auth.store';
import { OrderStore } from '../../../application/order.store';
import { Alert } from '../../shared/alert';

@Component({
  selector: 'app-orders-page',
  imports: [CurrencyPipe, DatePipe, RouterLink, Alert],
  templateUrl: './orders-page.html',
})
export class OrdersPage implements OnInit {
  protected readonly store = inject(OrderStore);
  protected readonly auth = inject(AuthStore);

  ngOnInit(): void {
    this.store.load();
  }
}
