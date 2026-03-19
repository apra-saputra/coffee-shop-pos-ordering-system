import "dotenv/config";
import { PrismaClient } from "@/generated/prisma/client";
// import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaLibSql } from "@prisma/adapter-libsql";

// const connectionString = `${process.env.DATABASE_URL}`;

const globalForPrisma = global as unknown as { prisma: PrismaClient };
// const adapterSqlFileLocal = new PrismaBetterSqlite3({ url: connectionString });

const adapterOnline = new PrismaLibSql({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: [{ level: "query", emit: "stdout" }],
    adapter: adapterOnline,
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
