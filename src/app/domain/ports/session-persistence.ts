import { Session } from '../models/session';

// Dónde se guarda la sesión para que sobreviva a un refresh
export abstract class SessionPersistence {
  abstract load(): Session | null;
  abstract save(session: Session): void;
  abstract clear(): void;
}
