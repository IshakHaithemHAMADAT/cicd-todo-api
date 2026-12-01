import { Pool } from 'pg';

/** Crée un pool de connexions à partir de DATABASE_URL. */
export function createPool(url = process.env.DATABASE_URL): Pool {
  if (!url) {
    throw new Error('DATABASE_URL est absente.');
  }
  return new Pool({ connectionString: url });
}
