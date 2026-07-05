import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const PILOT_USERS = [
  {
    email: "admin@pitogo.gov.ph",
    name: "System Administrator",
    password: "admin2026!",
    role: "admin" as const,
  },
  {
    email: "mayor@pitogo.gov.ph",
    name: "Hon. Municipal Mayor",
    password: "mayor2026!",
    role: "admin" as const,
  },
  {
    email: "vicemayor@pitogo.gov.ph",
    name: "Hon. Vice Mayor",
    password: "vm2026!",
    role: "member" as const,
  },
  {
    email: "kagawad1@pitogo.gov.ph",
    name: "Kagawad I",
    password: "kag12026!",
    role: "member" as const,
  },
  {
    email: "kagawad2@pitogo.gov.ph",
    name: "Kagawad II",
    password: "kag22026!",
    role: "member" as const,
  },
  {
    email: "kagawad3@pitogo.gov.ph",
    name: "Kagawad III",
    password: "kag32026!",
    role: "member" as const,
  },
  {
    email: "secretary@pitogo.gov.ph",
    name: "SB Secretary",
    password: "sec2026!",
    role: "staff" as const,
  },
  {
    email: "demo@pitogo.gov.ph",
    name: "Demo User",
    password: "demo123",
    role: "member" as const,
  },
];

async function main() {
  console.log("Seeding pilot user accounts...");

  for (const user of PILOT_USERS) {
    const passwordHash = await bcrypt.hash(user.password, 12);
    await prisma.user.upsert({
      where: { email: user.email },
      update: { name: user.name, passwordHash, role: user.role },
      create: {
        email: user.email,
        name: user.name,
        passwordHash,
        role: user.role,
      },
    });
    console.log(`  ${user.role.padEnd(6)} ${user.email}`);
  }

  console.log(`\nSeeded ${PILOT_USERS.length} users.`);
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
