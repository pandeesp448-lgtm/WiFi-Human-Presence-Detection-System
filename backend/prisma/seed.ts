import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const DETECTIONS = [
  { rssi: -45, presence: true, confidence: 95.0, createdAt: new Date(Date.now() - 50 * 60000) },
  { rssi: -48, presence: true, confidence: 92.5, createdAt: new Date(Date.now() - 40 * 60000) },
  { rssi: -60, presence: true, confidence: 80.0, createdAt: new Date(Date.now() - 30 * 60000) },
  { rssi: -82, presence: false, confidence: 15.0, createdAt: new Date(Date.now() - 20 * 60000) },
  { rssi: -88, presence: false, confidence: 5.0, createdAt: new Date(Date.now() - 10 * 60000) },
  { rssi: -42, presence: true, confidence: 98.0, createdAt: new Date() }
];

async function main() {
  console.log("🌱  Seeding database with single-room detections...");

  // Clear old detections
  await prisma.detection.deleteMany();

  // Create new detections
  for (const det of DETECTIONS) {
    await prisma.detection.create({
      data: det,
    });
  }

  console.log(`✅  Seeded ${DETECTIONS.length} detections`);
  console.log("🎉  Done!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
