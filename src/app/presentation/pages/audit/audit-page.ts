import { DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { AuditStore } from '../../../application/audit.store';
import { Alert } from '../../shared/alert';

@Component({
  selector: 'app-audit-page',
  imports: [DatePipe, Alert],
  templateUrl: './audit-page.html',
})
export class AuditPage implements OnInit {
  protected readonly store = inject(AuditStore);

  ngOnInit(): void {
    this.store.load();
  }
}
