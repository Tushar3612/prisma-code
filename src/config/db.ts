import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { env } from "./env.js";
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};
(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};
const adapter = new PrismaMariaDb({
  host: env.DATABASE_HOST,
  port: Number(env.DATABASE_PORT),
  user: env.DATABASE_USER,
  password: env.DATABASE_PASSWORD,
  database: env.DATABASE_NAME,
  connectionLimit: 20,
});

// const adapter = new PrismaMariaDb({
 
// });
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ["query", "error", "warn"],
    adapter,
  });

if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}