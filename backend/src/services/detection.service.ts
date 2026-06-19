import { prisma } from "../lib/prisma";
// @ts-ignore
import KNN from "ml-knn";
import * as tf from "@tensorflow/tfjs";

// Simulation configurations
const RSSI_MIN = -90;
const RSSI_MAX = -30;
const DETECTION_THRESHOLD = -60;

// Training Data: [Diminished RSSI 1, RSSI 2, RSSI 3]
const KNN_TRAINING_SET = [
  [-85, -84, -86], // Empty room state
  [-88, -87, -89], // Empty room state
  [-45, -52, -48], // Occupied state
  [-42, -49, -46]  // Occupied state
];

const KNN_LABELS = [0, 0, 1, 1]; // 0 = Empty, 1 = Occupied

// Train KNN Classifier
const knn = new KNN(KNN_TRAINING_SET, KNN_LABELS, { k: 2 });

// TensorFlow.js Neural Network training logic
let tfModel: tf.Sequential | null = null;
let isTfModelTraining = false;

async function trainTfModel() {
  if (isTfModelTraining) return;
  isTfModelTraining = true;
  console.log("Starting TensorFlow.js Neural Network training...");
  
  try {
    const xs = tf.tensor2d(KNN_TRAINING_SET);
    const ys = tf.tensor2d(KNN_LABELS.map(l => [l]));

    const model = tf.sequential();
    model.add(tf.layers.dense({ units: 8, activation: "relu", inputShape: [3] }));
    model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));

    model.compile({
      optimizer: tf.train.adam(0.05),
      loss: "binaryCrossentropy",
      metrics: ["accuracy"],
    });

    await model.fit(xs, ys, {
      epochs: 80,
      shuffle: true,
      verbose: 0
    });

    tfModel = model;
    console.log("TensorFlow.js Neural Network training completed successfully!");
    
    // Dispose tensors to prevent memory leak
    xs.dispose();
    ys.dispose();
  } catch (err) {
    console.error("TensorFlow.js model training failed:", err);
  } finally {
    isTfModelTraining = false;
  }
}

// Trigger training immediately
trainTfModel();

let isOverrideActive = false;
let overridePresence = false;
let isSimulationActive = true;

/**
 * Calculates presence confidence based on RSSI.
 * High signal (closer to -30) -> High confidence of presence.
 * Low signal (closer to -90) -> High confidence of empty.
 */
function calculateConfidence(rssi: number, presence: boolean): number {
  if (presence) {
    // If RSSI is -30, confidence is 100%. If -60, confidence is 60%.
    const ratio = (rssi - DETECTION_THRESHOLD) / (RSSI_MAX - DETECTION_THRESHOLD);
    return Math.round(50 + ratio * 50);
  } else {
    // If RSSI is -90, confidence is 100%. If -60, confidence is 60%.
    const ratio = (DETECTION_THRESHOLD - rssi) / (DETECTION_THRESHOLD - RSSI_MIN);
    return Math.round(50 + ratio * 50);
  }
}

/**
 * Single-room simulation tick. Runs every 2 seconds.
 */
async function runSimulationTick() {
  if (!isSimulationActive) return;

  try {
    let rssi = -60;
    let presence = false;

    if (isOverrideActive) {
      presence = overridePresence;
      // Jitter RSSI based on the overridden state
      if (presence) {
        // Occupied: RSSI around -45
        rssi = Math.floor(Math.random() * 15) - 50; // -50 to -36
      } else {
        // Empty: RSSI around -80
        rssi = Math.floor(Math.random() * 15) - 90; // -90 to -76
      }
    } else {
      // Automatic simulation using trained KNN classifier
      const latest = await prisma.detection.findFirst({
        orderBy: { createdAt: "desc" },
      });
      const lastRssi = latest ? latest.rssi : -70;

      // Random walk with boundaries to generate a base RSSI
      const walk = Math.floor(Math.random() * 11) - 5; // -5 to +5
      const newBaseRssi = Math.max(RSSI_MIN, Math.min(RSSI_MAX, lastRssi + walk));

      // Generate a 3-channel antenna RSSI vector with jitter
      const rssiVector = [
        newBaseRssi + (Math.floor(Math.random() * 5) - 2),
        newBaseRssi + (Math.floor(Math.random() * 5) - 2),
        newBaseRssi + (Math.floor(Math.random() * 5) - 2),
      ];

      // Predict presence using trained KNN classifier
      const prediction = knn.predict(rssiVector);
      presence = prediction === 1;

      // Use average RSSI for DB logging
      rssi = Math.round(rssiVector.reduce((a, b) => a + b, 0) / 3);
    }

    const confidence = calculateConfidence(rssi, presence);

    // Persist to DB
    await prisma.detection.create({
      data: {
        rssi,
        presence,
        confidence,
      },
    });

    // Keep database trimmed to last 100 records
    const count = await prisma.detection.count();
    if (count > 100) {
      const oldest = await prisma.detection.findMany({
        orderBy: { createdAt: "desc" },
        skip: 100,
        select: { id: true },
      });
      if (oldest.length > 0) {
        await prisma.detection.deleteMany({
          where: { id: { in: oldest.map((d: { id: string }) => d.id) } },
        });
      }
    }
  } catch (err) {
    // Silently handle database errors during simulation
  }
}

// Start simulation loop
setInterval(runSimulationTick, 2000);

// Exported services

export async function getLatestDetection() {
  return prisma.detection.findFirst({
    orderBy: { createdAt: "desc" },
  });
}

export async function getDetectionHistory(limit = 20) {
  return prisma.detection.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}

export async function setManualOverride(presence: boolean) {
  isOverrideActive = true;
  overridePresence = presence;

  // Immediately generate a reading with the overridden presence state
  let rssi = presence
    ? Math.floor(Math.random() * 10) - 45  // -45 to -36
    : Math.floor(Math.random() * 10) - 85; // -85 to -76
  const confidence = calculateConfidence(rssi, presence);

  const newDetection = await prisma.detection.create({
    data: {
      rssi,
      presence,
      confidence,
    },
  });

  return newDetection;
}

export function clearManualOverride() {
  isOverrideActive = false;
  return { success: true, message: "Manual override cleared" };
}

export function setSimulationActive(active: boolean) {
  isSimulationActive = active;
  return { success: true, simulationActive: isSimulationActive };
}

export function getStatusDetails() {
  return {
    isSimulationActive,
    isOverrideActive,
    overridePresence,
  };
}

export function predictPresence(rssiVector: number[]) {
  const prediction = knn.predict(rssiVector);
  return {
    prediction,
    presence: prediction === 1
  };
}

export function predictPresenceTf(rssiVector: number[]) {
  if (!tfModel) {
    const avg = rssiVector.reduce((a, b) => a + b, 0) / 3;
    const presence = avg > -60;
    return {
      presence,
      confidence: 50,
      prediction: presence ? 1 : 0,
      probability: presence ? 0.9 : 0.1
    };
  }

  return tf.tidy(() => {
    const input = tf.tensor2d([rssiVector]);
    const output = tfModel!.predict(input) as tf.Tensor;
    const probability = output.dataSync()[0];
    const presence = probability >= 0.5;
    const confidence = Math.round(50 + Math.abs(probability - 0.5) * 100);

    return {
      prediction: presence ? 1 : 0,
      presence,
      confidence,
      probability
    };
  });
}

export async function reseedDatabase() {
  await prisma.detection.deleteMany();

  const DETECTIONS = [
    { rssi: -45, presence: true, confidence: 95.0, createdAt: new Date(Date.now() - 50 * 60000) },
    { rssi: -48, presence: true, confidence: 92.5, createdAt: new Date(Date.now() - 40 * 60000) },
    { rssi: -60, presence: true, confidence: 80.0, createdAt: new Date(Date.now() - 30 * 60000) },
    { rssi: -82, presence: false, confidence: 15.0, createdAt: new Date(Date.now() - 20 * 60000) },
    { rssi: -88, presence: false, confidence: 5.0, createdAt: new Date(Date.now() - 10 * 60000) },
    { rssi: -42, presence: true, confidence: 98.0, createdAt: new Date() }
  ];

  for (const det of DETECTIONS) {
    await prisma.detection.create({
      data: det,
    });
  }

  return { success: true, count: DETECTIONS.length };
}
