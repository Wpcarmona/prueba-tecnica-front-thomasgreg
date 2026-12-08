import { Provider } from '@angular/core';
import { AuditRepository } from '../domain/ports/audit.repository';
import { AuthRepository } from '../domain/ports/auth.repository';
import { InventoryRepository } from '../domain/ports/inventory.repository';
import { OrderRepository } from '../domain/ports/order.repository';
import { ProductRepository } from '../domain/ports/product.repository';
import { ReportRepository } from '../domain/ports/report.repository';
import { SessionPersistence } from '../domain/ports/session-persistence';
import { SettingsRepository } from '../domain/ports/settings.repository';
import { UserRepository } from '../domain/ports/user.repository';
import { HttpAuditRepository } from './repositories/http-audit.repository';
import { HttpAuthRepository } from './repositories/http-auth.repository';
import { HttpInventoryRepository } from './repositories/http-inventory.repository';
import { HttpOrderRepository } from './repositories/http-order.repository';
import { HttpProductRepository } from './repositories/http-product.repository';
import { HttpReportRepository } from './repositories/http-report.repository';
import { HttpSettingsRepository } from './repositories/http-settings.repository';
import { HttpUserRepository } from './repositories/http-user.repository';
import { LocalSessionPersistence } from './storage/local-session-persistence';

// Único lugar donde se decide qué adaptador usa cada puerto
export const infrastructureProviders: Provider[] = [
  { provide: AuthRepository, useClass: HttpAuthRepository },
  { provide: UserRepository, useClass: HttpUserRepository },
  { provide: ProductRepository, useClass: HttpProductRepository },
  { provide: InventoryRepository, useClass: HttpInventoryRepository },
  { provide: OrderRepository, useClass: HttpOrderRepository },
  { provide: ReportRepository, useClass: HttpReportRepository },
  { provide: AuditRepository, useClass: HttpAuditRepository },
  { provide: SettingsRepository, useClass: HttpSettingsRepository },
  { provide: SessionPersistence, useClass: LocalSessionPersistence },
];
