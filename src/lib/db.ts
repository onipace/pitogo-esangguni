import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL not configured");
  }

  // Use Neon serverless adapter when DB_PROVIDER=neon, otherwise standard PrismaClient
  if (process.env.DB_PROVIDER === "neon") {
    // Dynamic import to avoid bundling Neon deps when not needed
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaNeon } = require("@prisma/adapter-neon");
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { Pool } = require("@neondatabase/serverless");
    const pool = new Pool({ connectionString });
    const adapter = new PrismaNeon(pool);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return new PrismaClient({ adapter } as any);
  }

  return new PrismaClient({
    datasources: { db: { url: connectionString } },
  });
}

/** Lazy singleton — only connects when first accessed at runtime, not at build time. */
export function getPrisma(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}
