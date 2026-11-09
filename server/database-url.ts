export function getDatabaseUrl(): string {
  const databaseUrl = process.env.NEON_DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("Set NEON_DATABASE_URL to the intended PostgreSQL connection string.");
  }

  return databaseUrl;
}
