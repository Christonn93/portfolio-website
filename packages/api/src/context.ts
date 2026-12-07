import type { Session } from "@portfolio/auth";
import type { Database } from "@portfolio/db";

export type Context = {
  session: Session | null;
  db: Database;
};
