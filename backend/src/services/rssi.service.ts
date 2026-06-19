/**
 * RSSI Simulation Service
 * Handles WiFi signal strength simulation and human presence detection logic.
 */

// RSSI range constants
const RSSI_MIN = -90;
const RSSI_MAX = -30;
const DETECTION_THRESHOLD = -60;

/**
 * Simulate an RSSI value between -90 and -30 dBm.
 */
export function getSimulatedRSSI(): number {
  return Math.floor(Math.random() * (RSSI_MAX - RSSI_MIN + 1)) + RSSI_MIN;
}

/**
 * Determine human presence status based on RSSI value.
 * @param rssi - The RSSI value in dBm
 * @returns "Human Detected" if RSSI > threshold, otherwise "No Human"
 */
export function getPresenceStatus(rssi: number): string {
  return rssi > DETECTION_THRESHOLD ? "Human Detected" : "No Human";
}
