import { Router, Request, Response } from "express";
import {
  getLatestDetection,
  getDetectionHistory,
  setManualOverride,
  clearManualOverride,
  setSimulationActive,
  getStatusDetails,
  predictPresence,
  predictPresenceTf,
  reseedDatabase,
} from "../services/detection.service";
import { prisma } from "../lib/prisma";

const router = Router();

// -----------------------------------------------------------------
// Root
// -----------------------------------------------------------------
router.get("/", (_req: Request, res: Response) => {
  res.json({ message: "AI & DS Department WiFi Presence Detection API Running" });
});

// -----------------------------------------------------------------
// Live Status
// -----------------------------------------------------------------
router.get("/status", async (_req: Request, res: Response) => {
  try {
    const latest = await getLatestDetection();
    const config = getStatusDetails();
    res.json({
      success: true,
      detection: latest || { rssi: -90, presence: false, confidence: 100, createdAt: new Date() },
      config,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error("GET /status error:", err);
    res.status(500).json({ error: "Failed to fetch live status" });
  }
});

// -----------------------------------------------------------------
// History — recent detection logs/records
// GET /history?limit=20
// -----------------------------------------------------------------
router.get("/history", async (req: Request, res: Response) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;
    const history = await getDetectionHistory(limit);
    res.json({ success: true, history, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error("GET /history error:", err);
    res.status(500).json({ error: "Failed to fetch detection history" });
  }
});

// -----------------------------------------------------------------
// Control — manual occupancy override, persisted to DB
// POST /control  { presence: boolean }
// -----------------------------------------------------------------
router.post("/control", async (req: Request, res: Response) => {
  try {
    const { presence } = req.body as { presence: boolean };

    if (presence === undefined || typeof presence !== "boolean") {
      res.status(400).json({ error: "presence (boolean) is required." });
      return;
    }

    const updated = await setManualOverride(presence);
    res.json({ success: true, detection: updated });
  } catch (err) {
    console.error("POST /control error:", err);
    res.status(500).json({ error: "Failed to update override presence" });
  }
});

// -----------------------------------------------------------------
// Clear Override
// POST /control/clear
// -----------------------------------------------------------------
router.post("/control/clear", (_req: Request, res: Response) => {
  const result = clearManualOverride();
  res.json(result);
});

// -----------------------------------------------------------------
// Toggle Simulation
// POST /control/simulation { active: boolean }
// -----------------------------------------------------------------
router.post("/control/simulation", (req: Request, res: Response) => {
  const { active } = req.body as { active: boolean };
  if (active === undefined || typeof active !== "boolean") {
    res.status(400).json({ error: "active (boolean) is required." });
    return;
  }
  const result = setSimulationActive(active);
  res.json(result);
});

// -----------------------------------------------------------------
// Test KNN & TFJS Predict
// POST /predict { rssiVector: number[] }
// -----------------------------------------------------------------
router.post("/predict", (req: Request, res: Response) => {
  try {
    const { rssiVector } = req.body as { rssiVector: number[] };
    if (!rssiVector || !Array.isArray(rssiVector) || rssiVector.length !== 3) {
      res.status(400).json({ error: "rssiVector must be an array of 3 numbers." });
      return;
    }
    const parsedVector = rssiVector.map(n => Number(n));
    if (parsedVector.some(isNaN)) {
      res.status(400).json({ error: "All values in rssiVector must be numbers." });
      return;
    }
    const knnRes = predictPresence(parsedVector);
    const tfjsRes = predictPresenceTf(parsedVector);
    res.json({
      success: true,
      rssiVector: parsedVector,
      knn: {
        prediction: knnRes.prediction,
        presence: knnRes.presence,
        label: knnRes.presence ? "Occupied" : "Empty",
      },
      tfjs: {
        prediction: tfjsRes.prediction,
        presence: tfjsRes.presence,
        label: tfjsRes.presence ? "Occupied" : "Empty",
        confidence: tfjsRes.confidence,
        probability: tfjsRes.probability
      }
    });
  } catch (err) {
    console.error("POST /predict error:", err);
    res.status(500).json({ error: "Prediction failed" });
  }
});

// -----------------------------------------------------------------
// Seed Database
// POST /control/database/seed
// -----------------------------------------------------------------
router.post("/control/database/seed", async (_req: Request, res: Response) => {
  try {
    const result = await reseedDatabase();
    res.json(result);
  } catch (err) {
    console.error("POST /control/database/seed error:", err);
    res.status(500).json({ error: "Failed to reseed database" });
  }
});

// -----------------------------------------------------------------
// ESP32 Data Ingestion — Receives real RSSI from hardware
// POST /detect  { rssi1: number, rssi2: number, rssi3: number }
// -----------------------------------------------------------------
router.post("/detect", async (req: Request, res: Response) => {
  try {
    const { rssi1, rssi2, rssi3 } = req.body;

    if (rssi1 === undefined || rssi2 === undefined || rssi3 === undefined) {
      res.status(400).json({ error: "rssi1, rssi2, rssi3 (numbers) are required." });
      return;
    }

    const rssiVector = [Number(rssi1), Number(rssi2), Number(rssi3)];

    if (rssiVector.some(isNaN)) {
      res.status(400).json({ error: "All RSSI values must be valid numbers." });
      return;
    }

    const avgRssi = Math.round(rssiVector.reduce((a, b) => a + b, 0) / 3);

    // Predict using KNN and TF.js classifiers
    const knnRes = predictPresence(rssiVector);
    const tfjsRes = predictPresenceTf(rssiVector);

    // Use KNN as primary prediction
    const presence = knnRes.presence;
    const confidence = typeof tfjsRes.confidence === "number" ? tfjsRes.confidence : 80;

    // Save to database
    const detection = await prisma.detection.create({
      data: { rssi: avgRssi, presence, confidence },
    });

    console.log(
      `📡 [ESP32] RSSI=[${rssiVector.join(", ")}] → Avg=${avgRssi} dBm | ` +
      `Presence=${presence ? "OCCUPIED" : "EMPTY"} | Confidence=${confidence}%`
    );

    res.json({
      success: true,
      detection: {
        id: detection.id,
        rssi: avgRssi,
        presence,
        confidence,
        method: "knn+tfjs",
        knn: knnRes,
        tfjs: tfjsRes,
      },
    });
  } catch (err) {
    console.error("POST /detect error:", err);
    res.status(500).json({ error: "Failed to process ESP32 detection data" });
  }
});

export default router;
