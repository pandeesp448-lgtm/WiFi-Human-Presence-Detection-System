// =========================================================================
// WiFi Human Presence Detection — ESP32 RSSI Scanner
// AI & DS Department
// =========================================================================

#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// ─────────────────────────────────────────────
// 🔧 CONFIGURATION — CHANGE THESE VALUES
// ─────────────────────────────────────────────

// WiFi credentials (ESP32 connects to this network)
const char* WIFI_SSID     = "YOUR_WIFI_NAME";      // 👈 Change this
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";   // 👈 Change this

// Backend server IP (your PC's IP address where backend runs)
// Find your IP: Open CMD → type 'ipconfig' → look for IPv4 Address
const char* SERVER_IP   = "192.168.1.100";          // 👈 Change this
const int   SERVER_PORT = 8000;

// Target WiFi APs to scan RSSI from (can be same or different networks)
// These are the SSIDs whose signal strength we measure
const char* TARGET_AP_1 = "YOUR_WIFI_NAME";         // 👈 AP 1 (Primary)
const char* TARGET_AP_2 = "YOUR_WIFI_NAME";         // 👈 AP 2 (can be same)
const char* TARGET_AP_3 = "YOUR_WIFI_NAME";         // 👈 AP 3 (can be same)

// Scan interval in milliseconds
const unsigned long SCAN_INTERVAL = 2000; // 2 seconds

// ─────────────────────────────────────────────
// GLOBAL VARIABLES
// ─────────────────────────────────────────────
unsigned long lastScanTime = 0;
int failCount = 0;

void setup() {
  Serial.begin(115200);
  delay(1000);

  Serial.println("╔══════════════════════════════════════════╗");
  Serial.println("║  WiFi Human Presence Detection — ESP32  ║");
  Serial.println("║  AI & DS Department                     ║");
  Serial.println("╚══════════════════════════════════════════╝");
  Serial.println();

  // Connect to WiFi
  connectToWiFi();
}

void loop() {
  // Reconnect if WiFi drops
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("⚠️ WiFi disconnected! Reconnecting...");
    connectToWiFi();
  }

  // Scan and send data at intervals
  if (millis() - lastScanTime >= SCAN_INTERVAL) {
    lastScanTime = millis();
    scanAndSend();
  }
}

// ─────────────────────────────────────────────
// WiFi Connection
// ─────────────────────────────────────────────
void connectToWiFi() {
  Serial.print("📡 Connecting to WiFi: ");
  Serial.println(WIFI_SSID);

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  int attempts = 0;
  while (WiFi.status() != WL_CONNECTED && attempts < 30) {
    delay(500);
    Serial.print(".");
    attempts++;
  }

  if (WiFi.status() == WL_CONNECTED) {
    Serial.println();
    Serial.println("✅ WiFi Connected!");
    Serial.print("   IP Address: ");
    Serial.println(WiFi.localIP());
    Serial.print("   Signal Strength (RSSI): ");
    Serial.print(WiFi.RSSI());
    Serial.println(" dBm");
    Serial.println();
  } else {
    Serial.println();
    Serial.println("❌ WiFi Connection Failed! Retrying in 5s...");
    delay(5000);
    ESP.restart();
  }
}

// ─────────────────────────────────────────────
// Scan WiFi Networks and Extract RSSI
// ─────────────────────────────────────────────
void scanAllRSSI(int &rssi1, int &rssi2, int &rssi3) {
  Serial.println("🔍 Scanning WiFi networks...");
  
  int numNetworks = WiFi.scanNetworks(false, false, false, 200);
  
  rssi1 = -95;
  rssi2 = -95;
  rssi3 = -95;

  for (int i = 0; i < numNetworks; i++) {
    String ssid = WiFi.SSID(i);
    int rssi = WiFi.RSSI(i);

    if (ssid == String(TARGET_AP_1) && rssi > rssi1) rssi1 = rssi;
    if (ssid == String(TARGET_AP_2) && rssi > rssi2) rssi2 = rssi;
    if (ssid == String(TARGET_AP_3) && rssi > rssi3) rssi3 = rssi;
  }

  WiFi.scanDelete();
  
  Serial.printf("   📶 AP1 [%s]: %d dBm\n", TARGET_AP_1, rssi1);
  Serial.printf("   📶 AP2 [%s]: %d dBm\n", TARGET_AP_2, rssi2);
  Serial.printf("   📶 AP3 [%s]: %d dBm\n", TARGET_AP_3, rssi3);
}

// ─────────────────────────────────────────────
// Send RSSI Data to Backend API
// ─────────────────────────────────────────────
void scanAndSend() {
  int rssi1, rssi2, rssi3;
  scanAllRSSI(rssi1, rssi2, rssi3);

  // Build JSON payload
  StaticJsonDocument<200> doc;
  doc["rssi1"] = rssi1;
  doc["rssi2"] = rssi2;
  doc["rssi3"] = rssi3;

  String jsonPayload;
  serializeJson(doc, jsonPayload);

  // Send HTTP POST
  HTTPClient http;
  String url = "http://" + String(SERVER_IP) + ":" + String(SERVER_PORT) + "/detect";
  
  Serial.print("📤 Sending to: ");
  Serial.println(url);

  http.begin(url);
  http.addHeader("Content-Type", "application/json");
  
  int httpCode = http.POST(jsonPayload);

  if (httpCode > 0) {
    String response = http.getString();
    Serial.printf("✅ Response [%d]: ", httpCode);
    Serial.println(response);

    // Parse response
    StaticJsonDocument<512> resDoc;
    DeserializationError error = deserializeJson(resDoc, response);
    
    if (!error && resDoc["success"]) {
      bool presence = resDoc["detection"]["presence"];
      int confidence = resDoc["detection"]["confidence"];
      
      Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
      Serial.printf("🏠 Presence: %s\n", presence ? "✅ OCCUPIED" : "❌ EMPTY");
      Serial.printf("📊 Confidence: %d%%\n", confidence);
      Serial.println("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    }
    
    failCount = 0;
  } else {
    Serial.printf("❌ HTTP Error: %s\n", http.errorToString(httpCode).c_str());
    failCount++;
    
    if (failCount > 10) {
      Serial.println("⚠️ Too many failures. Restarting ESP32...");
      ESP.restart();
    }
  }

  http.end();
  Serial.println();
}
