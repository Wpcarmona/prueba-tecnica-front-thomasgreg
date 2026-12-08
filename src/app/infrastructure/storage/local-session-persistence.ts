import { Injectable } from '@angular/core';
import { Session } from '../../domain/models/session';
import { SessionPersistence } from '../../domain/ports/session-persistence';

const KEY = 'session';

@Injectable()
export class LocalSessionPersistence extends SessionPersistence {
  load(): Session | null {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  }

  save(session: Session): void {
    localStorage.setItem(KEY, JSON.stringify(session));
  }

  clear(): void {
    localStorage.removeItem(KEY);
  }
}
