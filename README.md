<div align="center">

# 📡 WiFi Human Presence Detection System
### Real-Time IoT Occupancy Intelligence & Machine Learning Dashboard

[![React](https://img.shields.io/badge/React-v19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-v5.3+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-v20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-ML-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://js.tensorflow.org/)
[![ESP32](https://img.shields.io/badge/ESP32-Hardware-E7352C?style=for-the-badge&logo=espressif&logoColor=white)](https://www.espressif.com/)

**An end-to-end full-stack IoT and Machine Learning platform** that uses WiFi RSSI (Received Signal Strength Indicator) patterns to detect human presence. Complete with Edge-hardware scanning, AI-powered backend inference, and a stunning 3D isometric glassmorphism dashboard.

</div>

---

## ✨ Features

- **📡 IoT Edge Scanning (ESP32)**: Continuously scans multi-access-point WiFi signal strength (RSSI) without requiring client connections.
- **🧠 Dual-Model ML Inference**: Analyzes signal distortions using both **K-Nearest Neighbors (KNN)** and a **TensorFlow.js Neural Network (ANN)** to classify space occupancy in real-time.
- **🎨 3D Isometric UI**: A state-of-the-art glassmorphism React dashboard featuring animated SVG 3D floor plans, dynamic heatmaps, and pulsing WiFi wave propagations.
- **📊 Real-Time Telemetry**: Live oscilloscope-style ECG waveforms, radial gauges, and dynamic alerts.
- **🗄️ Database Persistence**: Stores detection history, confidence scores, and historical snapshots via Prisma ORM for time-series analytics.

---

## 🛠 Tech Stack

### 🖥️ Frontend (UI & Visualization)
- **React 19** + **TypeScript**: Modern component architecture.
- **Vite**: Lightning-fast HMR and optimized production builds.
- **Recharts**: For smooth analytical graphs and data visualization.
- **Vanilla CSS (Custom)**: A deeply customized, zero-dependency glassmorphism design system using pure CSS variables and dynamic runtime classes.
- **Tabler Icons**: Lightweight SVG iconography.

### ⚙️ Backend (API & Machine Learning)
- **Node.js** + **Express**: High-performance RESTful API.
- **TypeScript**: End-to-end type safety.
- **Prisma ORM**: Database management, schema migrations, and type-safe queries.
- **SQLite / PostgreSQL**: Relational database for telemetry persistence.
- **@tensorflow/tfjs**: Node-native artificial neural network predictions.
- **ml-knn**: K-Nearest Neighbor classification algorithms.

### 🔌 Edge Hardware (IoT)
- **ESP32 Microcontroller**: Dual-core SoC with integrated WiFi.
- **C++ / Arduino IDE**: Core embedded programming.
- **ArduinoJson**: Efficient memory-safe JSON serialization.
- **HTTPClient**: For rapid REST API ingestion to the backend.

---

## 🔄 Complete System Workflow

The architecture operates in a continuous real-time loop bridging hardware, AI, and UI:

```mermaid
graph TD
    subgraph Edge Hardware
        A[ESP32 Microcontroller] -->|Scans APs| B(Collect RSSI Vector)
        B -->|Formats JSON| C[HTTP POST Payload]
    end

    subgraph Backend API
        C -->|POST /detect| D(Express Server)
        D -->|Vector Analysis| E{ML Inference Engine}
        E -->|ml-knn| F[KNN Prediction]
        E -->|tfjs| G[ANN Prediction]
        F --> H(Aggregate Confidence)
        G --> H
        H -->|Save| I[(Prisma Database)]
    end

    subgraph Frontend Dashboard
        I -->|GET /status| J(React Dashboard)
        J --> K[Update 3D SVG Map]
        J --> L[Update ECG Charts]
        J --> M[Trigger CSS Animations]
    end
```

### Step-by-step Execution:
1. **Signal Collection:** The ESP32 scans 3 target Access Points (APs) every 2 seconds, extracting their RSSI values (which act as a proxy for Channel State Information / signal distortion).
2. **Data Ingestion:** The ESP32 constructs a JSON payload `{"rssi1": -45, "rssi2": -50, "rssi3": -62}` and POSTs it to the Node.js backend.
3. **Machine Learning Inference:** The Express backend receives the 3D vector. It feeds the data simultaneously into a trained KNN classifier and a TensorFlow.js Neural Network.
4. **Classification:** The AI models determine if the signal distortion matches patterns of human bodies absorbing/reflecting the RF waves. It calculates a boolean `Presence` and a `Confidence %`.
5. **Persistence:** The result is saved to the SQL database using Prisma.
6. **Visualization:** The React frontend (polling or via websockets) receives the updated state. CSS variables instantly update the UI—triggering SVG avatar glows, changing the oscilloscope trace color, and updating the confidence gauges.

---

## 🚀 Quick Start

### 1️⃣ Database & Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Initialize Prisma SQLite Database
npm run db:migrate
npm run db:seed

# Start the Backend Server (runs on Port 8000)
npm run dev
```

### 2️⃣ Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start the Vite Development Server (runs on Port 5173)
npm run dev
```
Navigate to **http://localhost:5173** to view the dashboard!

### 3️⃣ ESP32 Hardware Setup (Optional)
If you are deploying physical hardware:
1. Open `esp32/wifi_presence_detector/wifi_presence_detector.ino` in the Arduino IDE.
2. Update the `WIFI_SSID`, `WIFI_PASSWORD`, and `SERVER_IP` (your backend's local IP).
3. Set the target APs (`TARGET_AP_1`, `TARGET_AP_2`, `TARGET_AP_3`).
4. Flash the code to your ESP32 board.
5. Open the Serial Monitor at `115200` baud to verify successful POST requests to the backend.

*(Note: The frontend includes a "Local Simulation" toggle switch in the sidebar if you want to test the UI without physical ESP32 hardware!)*

---

## 📖 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/status` | Returns the latest presence state and model confidences. |
| `GET` | `/history` | Returns historical telemetry readings (with limit params). |
| `POST` | `/detect` | Hardware ingestion endpoint. Receives RSSI data from ESP32. |
| `POST` | `/predict` | Test endpoint to manually run a 3D RSSI vector through the ML models. |
| `POST` | `/control` | Set manual overrides for testing the UI dashboard. |

---

## 📄 License
Created for AI & DS Department Research and Demonstration.
