import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { ReportStore } from '../../../application/report.store';
import { Alert } from '../../shared/alert';

@Component({
  selector: 'app-reports-page',
  imports: [CurrencyPipe, Alert],
  templateUrl: './reports-page.html',
})
export class ReportsPage implements OnInit {
  protected readonly store = inject(ReportStore);

  ngOnInit(): void {
    this.store.loadAll();
  }
}
