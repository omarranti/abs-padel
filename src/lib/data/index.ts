import type { PadelRepository } from "./repository";
import { createMockRepository } from "./mock";

/**
 * The single factory. Tonight: mock. Later: when NEXT_PUBLIC_DATA_MODE=supabase,
 * return createSupabaseRepository() — same interface, zero UI changes.
 */
function createRepository(): PadelRepository {
  // if (process.env.NEXT_PUBLIC_DATA_MODE === "supabase") return createSupabaseRepository();
  return createMockRepository();
}

export const repo: PadelRepository = createRepository();
export type { PadelRepository } from "./repository";
