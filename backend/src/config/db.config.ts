import { PrismaClient } from '@prisma/client';
import ENV from "./env.config";

declare global {
  var __prisma: PrismaClient | undefined;
}

// Prevent multiple instances during development (hot reload)
const prisma = globalThis.__prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') {
  globalThis.__prisma = prisma;
}

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

export default prisma;