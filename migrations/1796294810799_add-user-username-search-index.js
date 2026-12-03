export const up = (pgm) => {
  pgm.sql(`
    CREATE EXTENSION IF NOT EXISTS pg_trgm;

    CREATE INDEX users_username_trgm_idx
    ON users USING GIN (username gin_trgm_ops);
  `);
};

export const down = (pgm) => {
  pgm.sql(`
    DROP INDEX IF EXISTS users_username_trgm_idx;
  `);
};
