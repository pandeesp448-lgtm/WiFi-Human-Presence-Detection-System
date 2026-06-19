import { useState, useEffect, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// =========================================================================
// PREMIUM VECTOR INLINE SVG ICONS
// =========================================================================

const IconActivity = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>;
const IconWifi = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01" />
  </svg>;
const IconSettings = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>;
const IconHistory = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <polyline points="3 3 3 8 8 8" />
    <line x1="12" y1="7" x2="12" y2="12" />
    <line x1="12" y1="12" x2="16" y2="14" />
  </svg>;
const IconSun = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>;
const IconMoon = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>;
const IconLock = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>;
const IconMail = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>;
const IconUser = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>;
const IconEye = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>;
const IconEyeOff = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>;
const IconLogout = ({
  size = 20,
  color = "currentColor"
}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>;
const IconGoogle = ({
  size = 20
}) => <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>;
interface DetectionLog {
  time: string;
  presence: boolean;
  rssi: number;
  confidence: number;
}
function App() {
  // Stable particle generation
  const [authParticles] = useState(() => {
    return [...Array(18)].map(() => ({
      width: `${4 + Math.random() * 6}px`,
      height: `${4 + Math.random() * 6}px`,
      left: `${Math.random() * 100}%`,
      background: `rgba(229, 193, 88, ${0.1 + Math.random() * 0.25})`,
      animationDuration: `${8 + Math.random() * 14}s`,
      animationDelay: `${Math.random() * 6}s`
    }));
  });

  // =========================================================================
  // AUTHENTICATION STATE & HANDLERS
  // =========================================================================
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("wifi_isLoggedIn") === "true";
  });
  const [currentUser, setCurrentUser] = useState<{
    name: string;
    email: string;
    avatarUrl?: string;
    authType: "credentials" | "google";
  } | null>(() => {
    const saved = localStorage.getItem("wifi_userProfile");
    return saved ? JSON.parse(saved) : null;
  });

  // Auth form states
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authEmail, setAuthEmail] = useState<string>("");
  const [authPassword, setAuthPassword] = useState<string>("");
  const [authName, setAuthName] = useState<string>("");
  const [authConfirmPassword, setAuthConfirmPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>("");
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [authShake, setAuthShake] = useState<boolean>(false);

  // Registered users store (localStorage)
  const getRegisteredUsers = (): {
    name: string;
    email: string;
    password: string;
  }[] => {
    const saved = localStorage.getItem("wifi_registered_users");
    return saved ? JSON.parse(saved) : [];
  };
  const triggerAuthError = (msg: string) => {
    setAuthError(msg);
    setAuthShake(true);
    setTimeout(() => setAuthShake(false), 500);
  };
  const handleCredentialLogin = () => {
    setAuthLoading(true);
    setAuthError("");
    setTimeout(() => {
      const users = getRegisteredUsers();
      const found = users.find(u => u.email.toLowerCase() === authEmail.toLowerCase() && u.password === authPassword);
      if (!found) {
        triggerAuthError("Invalid email or password. Please try again or create an account.");
        setAuthLoading(false);
        return;
      }
      const profile = {
        name: found.name,
        email: found.email,
        authType: "credentials" as const
      };
      localStorage.setItem("wifi_isLoggedIn", "true");
      localStorage.setItem("wifi_userProfile", JSON.stringify(profile));
      setCurrentUser(profile);
      setIsLoggedIn(true);
      setAuthLoading(false);
      setAuthEmail("");
      setAuthPassword("");
    }, 1200);
  };
  const handleSignup = () => {
    setAuthLoading(true);
    setAuthError("");
    if (!authName.trim()) {
      triggerAuthError("Please enter your full name.");
      setAuthLoading(false);
      return;
    }
    if (!authEmail.trim() || !authEmail.includes("@")) {
      triggerAuthError("Please enter a valid email address.");
      setAuthLoading(false);
      return;
    }
    if (authPassword.length < 6) {
      triggerAuthError("Password must be at least 6 characters long.");
      setAuthLoading(false);
      return;
    }
    if (authPassword !== authConfirmPassword) {
      triggerAuthError("Passwords do not match. Please re-enter.");
      setAuthLoading(false);
      return;
    }
    setTimeout(() => {
      const users = getRegisteredUsers();
      const exists = users.find(u => u.email.toLowerCase() === authEmail.toLowerCase());
      if (exists) {
        triggerAuthError("An account with this email already exists. Please log in.");
        setAuthLoading(false);
        return;
      }
      const newUser = {
        name: authName.trim(),
        email: authEmail.trim(),
        password: authPassword
      };
      localStorage.setItem("wifi_registered_users", JSON.stringify([...users, newUser]));
      const profile = {
        name: newUser.name,
        email: newUser.email,
        authType: "credentials" as const
      };
      localStorage.setItem("wifi_isLoggedIn", "true");
      localStorage.setItem("wifi_userProfile", JSON.stringify(profile));
      setCurrentUser(profile);
      setIsLoggedIn(true);
      setAuthLoading(false);
      setAuthEmail("");
      setAuthPassword("");
      setAuthConfirmPassword("");
      setAuthName("");
    }, 1500);
  };
  const handleGoogleSignIn = () => {
    setAuthLoading(true);
    setAuthError("");
    setTimeout(() => {
      const profile = {
        name: "Google User",
        email: "user@gmail.com",
        avatarUrl: "",
        authType: "google" as const
      };
      localStorage.setItem("wifi_isLoggedIn", "true");
      localStorage.setItem("wifi_userProfile", JSON.stringify(profile));
      setCurrentUser(profile);
      setIsLoggedIn(true);
      setAuthLoading(false);
    }, 1800);
  };
  const handleLogout = () => {
    localStorage.removeItem("wifi_isLoggedIn");
    localStorage.removeItem("wifi_userProfile");
    setIsLoggedIn(false);
    setCurrentUser(null);
    setAuthMode("login");
    setAuthEmail("");
    setAuthPassword("");
    setAuthConfirmPassword("");
    setAuthName("");
    setAuthError("");
  };

  // Live states
  const [presence, setPresence] = useState<boolean>(false);
  const [rssi, setRssi] = useState<number>(-85);
  const [confidence, setConfidence] = useState<number>(100);
  const [timestamp, setTimestamp] = useState<string>("");

  // History & logs
  const [history, setHistory] = useState<DetectionLog[]>([]);
  const [events, setEvents] = useState<string[]>([]);

  // Simulation & Override state
  const [useBackend, setUseBackend] = useState<boolean>(true);
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [isSimulationActive, setIsSimulationActive] = useState<boolean>(true);
  const [isOverrideActive, setIsOverrideActive] = useState<boolean>(false);
  const [overridePresence, setOverridePresence] = useState<boolean>(false);

  // Custom UI tabs & Sensing threshold states
  const [activeTab, setActiveTab] = useState<"monitor" | "settings">("monitor");
  const [threshold, setThreshold] = useState<number>(-60);
  const [lightMode, setLightMode] = useState<boolean>(false);

  // KNN & TensorFlow.js Classifier Playground states
  const [knnAnt1, setKnnAnt1] = useState<number>(-46);
  const [knnAnt2, setKnnAnt2] = useState<number>(-50);
  const [knnAnt3, setKnnAnt3] = useState<number>(-47);
  const [predictionResult, setPredictionResult] = useState<{
    rssiVector: number[];
    fromBackend: boolean;
    knn: {
      presence: boolean;
      label: string;
    };
    tfjs: {
      presence: boolean;
      label: string;
      confidence: number;
      probability: number;
    };
  } | null>(null);
  const [knnLoading, setKnnLoading] = useState<boolean>(false);
  const localKnnPredict = (testReading: number[]): number => {
    const trainingSet = [[-85, -84, -86], [-88, -87, -89], [-45, -52, -48], [-42, -49, -46]];
    const predictions = [0, 0, 1, 1];

    // Calculate Euclidean distances
    const distances = trainingSet.map((trainPoint, idx) => {
      const sumSq = trainPoint.reduce((sum, val, dim) => sum + Math.pow(val - testReading[dim], 2), 0);
      return {
        distance: Math.sqrt(sumSq),
        label: predictions[idx]
      };
    });

    // Sort by distance ascending
    distances.sort((a, b) => a.distance - b.distance);

    // Take top K=2
    const k = 2;
    const kNearest = distances.slice(0, k);

    // Vote count
    const votes = kNearest.reduce((acc: {
      [key: number]: number;
    }, curr) => {
      acc[curr.label] = (acc[curr.label] || 0) + 1;
      return acc;
    }, {});

    // Find majority class
    let maxVotes = -1;
    let predictedClass = -1;
    for (const labelStr in votes) {
      const label = parseInt(labelStr, 10);
      if (votes[label] > maxVotes) {
        maxVotes = votes[label];
        predictedClass = label;
      }
    }
    return predictedClass;
  };
  const localTfjsPredict = (testReading: number[]): {
    presence: boolean;
    label: string;
    confidence: number;
    probability: number;
  } => {
    const norm = testReading.map(val => (val + 60) / 20);
    const weights = [1.2, 1.5, 1.3];
    const bias = 0.5;
    const dotProduct = norm[0] * weights[0] + norm[1] * weights[1] + norm[2] * weights[2] + bias;
    const probability = 1 / (1 + Math.exp(-dotProduct));
    const presence = probability >= 0.5;
    const confidence = Math.round(50 + Math.abs(probability - 0.5) * 100);
    return {
      presence,
      label: presence ? "Occupied" : "Empty",
      confidence,
      probability
    };
  };
  const handleKnnPredict = async () => {
    setKnnLoading(true);
    const vector = [knnAnt1, knnAnt2, knnAnt3];
    if (useBackend && backendOnline) {
      try {
        const response = await fetch("http://localhost:8000/predict", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            rssiVector: vector
          })
        });
        const data = await response.json();
        if (data.success) {
          setPredictionResult({
            rssiVector: data.rssiVector,
            fromBackend: true,
            knn: data.knn,
            tfjs: data.tfjs
          });
        }
      } catch (err) {
        console.error("Backend predict failed, falling back to local prediction", err);
        const knnPred = localKnnPredict(vector);
        const tfjsPred = localTfjsPredict(vector);
        setPredictionResult({
          rssiVector: vector,
          fromBackend: false,
          knn: {
            presence: knnPred === 1,
            label: knnPred === 1 ? "Occupied" : "Empty"
          },
          tfjs: tfjsPred
        });
      }
    } else {
      // Local prediction
      const knnPred = localKnnPredict(vector);
      const tfjsPred = localTfjsPredict(vector);
      setPredictionResult({
        rssiVector: vector,
        fromBackend: false,
        knn: {
          presence: knnPred === 1,
          label: knnPred === 1 ? "Occupied" : "Empty"
        },
        tfjs: tfjsPred
      });
    }
    setKnnLoading(false);
  };

  // Oscilloscope Animation helper
  const [sineOffset, setSineOffset] = useState<number>(0);
  const animateRef = useRef<number>(0);

  // Keep track of previous presence to detect transitions (Entry/Exit)
  const prevPresenceRef = useRef<boolean>(false);

  // Sidebar dynamic Oscilloscope path
  useEffect(() => {
    const animate = () => {
      setSineOffset(prev => (prev + 0.15) % 1000);
      animateRef.current = requestAnimationFrame(animate);
    };
    animateRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animateRef.current);
  }, []);
  const generateSineWave = () => {
    const points = [];
    const width = 170;
    const height = 40;
    const frequency = 0.08;
    for (let x = 0; x <= width; x += 2) {
      const offset = (x + sineOffset * 15) % 120;
      let y = height / 2;

      // Draw pulse shape at specific intervals to look like radar ping/heartbeat
      if (offset > 40 && offset < 50) {
        y -= (offset - 40) * 2; // Spike up
      } else if (offset >= 50 && offset < 56) {
        y += (offset - 50) * 3 - 20; // Drop down
      } else if (offset >= 56 && offset < 64) {
        y -= (offset - 56) * 1.5 - 18; // Return bump
      } else {
        y += Math.sin(x * frequency + sineOffset) * 0.8;
      }
      points.push(`${x},${y}`);
    }
    return `M ${points.join(" L ")}`;
  };

  // Sync data with Backend (with simulated fallback if backend is offline)
  useEffect(() => {
    if (!useBackend) {
      setTimeout(() => {
        setBackendOnline(false);
      }, 0);
      return;
    }
    const fetchData = async () => {
      try {
        const [statusRes, historyRes] = await Promise.all([fetch("http://localhost:8000/status"), fetch("http://localhost:8000/history?limit=20")]);
        if (!statusRes.ok || !historyRes.ok) throw new Error("API Offline");
        const statusData = await statusRes.json();
        const historyData = await historyRes.json();
        setBackendOnline(true);
        const latestDet = statusData.detection;
        setPresence(latestDet.presence);
        setRssi(latestDet.rssi);
        setConfidence(latestDet.confidence);
        setTimestamp(new Date(latestDet.createdAt).toLocaleTimeString());
        setIsSimulationActive(statusData.config.isSimulationActive);
        setIsOverrideActive(statusData.config.isOverrideActive);
        setOverridePresence(statusData.config.overridePresence);
        if (historyData.success) {
          const mappedHistory = historyData.history.slice().reverse() // Draw chronologically left-to-right
          .map((h: {
            createdAt: string;
            presence: boolean;
            rssi: number;
            confidence: number;
          }) => ({
            time: new Date(h.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit"
            }),
            presence: h.presence,
            rssi: h.rssi,
            confidence: h.confidence
          }));
          setHistory(mappedHistory);
        }
      } catch {
        setBackendOnline(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 1500);
    return () => clearInterval(interval);
  }, [useBackend]);

  // Local simulation engine (Runs when offline or manually disabled backend mode)
  useEffect(() => {
    if (useBackend && backendOnline) return; // Prioritize Backend API

    const simInterval = setInterval(() => {
      let nextRssi = -80;
      let nextPresence = false;
      if (isOverrideActive) {
        nextPresence = overridePresence;
        nextRssi = nextPresence ? Math.floor(Math.random() * 15) - 50 // Occupied: -50 to -35
        : Math.floor(Math.random() * 15) - 88; // Empty: -88 to -73
      } else if (isSimulationActive) {
        // Simple random-walk simulated readings
        const lastRssi = rssi;
        const walk = Math.floor(Math.random() * 11) - 5; // -5 to +5
        nextRssi = Math.max(-95, Math.min(-30, lastRssi + walk));
        nextPresence = nextRssi > threshold;
      } else {
        // Paused simulation
        return;
      }

      // Compute simple confidence
      let nextConfidence = 100;
      if (nextPresence) {
        const ratio = (nextRssi - threshold) / (-30 - threshold);
        nextConfidence = Math.round(50 + ratio * 50);
      } else {
        const ratio = (threshold - nextRssi) / (threshold - -90);
        nextConfidence = Math.round(50 + ratio * 50);
      }
      nextConfidence = Math.max(50, Math.min(100, nextConfidence));
      setPresence(nextPresence);
      setRssi(nextRssi);
      setConfidence(nextConfidence);
      const timeStr = new Date().toLocaleTimeString();
      setTimestamp(timeStr);

      // Add to history
      setHistory(prev => {
        const updated = [...prev, {
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
          }),
          presence: nextPresence,
          rssi: nextRssi,
          confidence: nextConfidence
        }];
        return updated.slice(-20); // Keep last 20 readings
      });
    }, 2000);
    return () => clearInterval(simInterval);
  }, [useBackend, backendOnline, isSimulationActive, isOverrideActive, overridePresence, rssi, threshold]);

  // Add event log on presence change
  useEffect(() => {
    if (presence !== prevPresenceRef.current) {
      const timeStr = new Date().toLocaleTimeString();
      const message = presence ? `🟢 Entry Detected: Space became OCCUPIED at ${timeStr}` : `🔴 Exit Detected: Space became EMPTY at ${timeStr}`;
      setEvents(prev => [message, ...prev.slice(0, 19)]);
      prevPresenceRef.current = presence;
    }
  }, [presence]);

  // Trigger manual overrides via API (or update local state if offline)
  const handleOverride = async (forceState: boolean) => {
    setIsOverrideActive(true);
    setOverridePresence(forceState);
    setPresence(forceState);
    const mockRssi = forceState ? -45 : -85;
    setRssi(mockRssi);
    setConfidence(98);
    const timeStr = new Date().toLocaleTimeString();
    setEvents(prev => [`⚙️ Manual override set: FORCED ${forceState ? "OCCUPIED" : "EMPTY"} at ${timeStr}`, ...prev.slice(0, 19)]);
    if (useBackend && backendOnline) {
      try {
        await fetch("http://localhost:8000/control", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            presence: forceState
          })
        });
      } catch (err) {
        console.error("Override API call failed", err);
      }
    }
  };
  const handleClearOverride = async () => {
    setIsOverrideActive(false);
    setEvents(prev => ["⚙️ Manual override cleared: Reverted to automatic sensing", ...prev.slice(0, 19)]);
    if (useBackend && backendOnline) {
      try {
        await fetch("http://localhost:8000/control/clear", {
          method: "POST"
        });
      } catch (err) {
        console.error("Clear override API call failed", err);
      }
    }
  };
  const handleToggleSimulation = async (active: boolean) => {
    setIsSimulationActive(active);
    setEvents(prev => [active ? "🔄 Simulation started" : "⏹️ Simulation paused", ...prev.slice(0, 19)]);
    if (useBackend && backendOnline) {
      try {
        await fetch("http://localhost:8000/control/simulation", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            active
          })
        });
      } catch (err) {
        console.error("Simulation toggle API call failed", err);
      }
    }
  };

  // Signal strength status texts
  const getRssiLabel = (val: number) => {
    if (val > -50) return "Excellent Signal";
    if (val > -65) return "Good / Stable Connection";
    if (val > -80) return "Weak / Fading Signal";
    return "Ambient Noise / Empty";
  };

  // =========================================================================
  // AUTH INPUT STYLE HELPER
  // =========================================================================


  // =========================================================================
  // RENDER: AUTH PAGE (Login / Signup)
  // =========================================================================
  if (!isLoggedIn) {
    return <div className="extracted-style-1">
        {/* Animated floating particles */}
        {authParticles.map((styleProps, i) => <div key={i} className="auth-particle" {...{ style: styleProps }} />)}

        {/* Grid overlay */}
        <div className="extracted-style-2" />

        {/* Radial glow */}
        <div className="extracted-style-3" />

        {/* Auth Card */}
        <div className={`auth-card  extracted-style-4${authShake ? "auth-shake" : ""}`}>
          {/* Logo / Brand */}
          <div className="extracted-style-5">
            <div className="extracted-style-6">
              <IconWifi size={28} color="#0f0f11" />
            </div>
            <h1 className="extracted-style-7">
              WiFi <span className="extracted-style-8">Presence</span>
            </h1>
            <p className="extracted-style-9">
              {authMode === "login" ? "Sign in to access the detection dashboard" : "Create your admin account"}
            </p>
          </div>

          {/* Mode Toggle Tabs */}
          <div className="extracted-style-10">
            <button onClick={() => {
            setAuthMode("login");
            setAuthError("");
          }} className={`${"extracted-style-11"} ${authMode === "login" ? "dyn-style-300-true" : "dyn-style-300-false"}`}>
              Sign In
            </button>
            <button onClick={() => {
            setAuthMode("signup");
            setAuthError("");
          }} className={`${"extracted-style-12"} ${authMode === "signup" ? "dyn-style-301-true" : "dyn-style-301-false"}`}>
              Create Account
            </button>
          </div>

          {/* Form Fields */}
          <form onSubmit={e => {
          e.preventDefault();
          if (authMode === "login") handleCredentialLogin();else handleSignup();
        }} className="extracted-style-13">
            {/* Name (Signup only) */}
            {authMode === "signup" && <div className="extracted-style-14">
                <div className="extracted-style-15">
                  <IconUser size={18} color="#e5c158" />
                </div>
                <input className="auth-input" type="text" placeholder="Full Name" value={authName} onChange={e => setAuthName(e.target.value)} />
              </div>}

            {/* Email */}
            <div className="extracted-style-16">
              <div className="extracted-style-17">
                <IconMail size={18} color="#e5c158" />
              </div>
              <input className="auth-input" type="email" placeholder="Email Address" value={authEmail} onChange={e => setAuthEmail(e.target.value)} />
            </div>

            {/* Password */}
            <div className="extracted-style-18">
              <div className="extracted-style-19">
                <IconLock size={18} color="#e5c158" />
              </div>
              <input className="auth-input" type={showPassword ? "text" : "password"} placeholder="Password" value={authPassword} onChange={e => setAuthPassword(e.target.value)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="extracted-style-20">
                {showPassword ? <IconEyeOff size={16} color="#e5c158" /> : <IconEye size={16} color="#e5c158" />}
              </button>
            </div>

            {/* Confirm Password (Signup only) */}
            {authMode === "signup" && <div className="extracted-style-21">
                <div className="extracted-style-22">
                  <IconLock size={18} color="#e5c158" />
                </div>
                <input className="auth-input" type={showConfirmPassword ? "text" : "password"} placeholder="Confirm Password" value={authConfirmPassword} onChange={e => setAuthConfirmPassword(e.target.value)} />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="extracted-style-23">
                  {showConfirmPassword ? <IconEyeOff size={16} color="#e5c158" /> : <IconEye size={16} color="#e5c158" />}
                </button>
              </div>}

            {/* Error Message */}
            {authError && <div className="extracted-style-24">{authError}</div>}

            {/* Submit Button */}
            <button type="submit" disabled={authLoading} className={`${"extracted-style-25"} ${authLoading ? "dyn-style-302-true" : "dyn-style-302-false"}`}>
              {authLoading ? <>
                  <span className="extracted-style-26" />
                  {authMode === "login" ? "Authenticating..." : "Creating Account..."}
                </> : authMode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div className="extracted-style-27">
            <div className="extracted-style-28" />
            <span className="extracted-style-29">or</span>
            <div className="extracted-style-30" />
          </div>

          {/* Google Sign In */}
          <button onClick={handleGoogleSignIn} disabled={authLoading} className={`${"extracted-style-31"} ${authLoading ? "dyn-style-303-true" : "dyn-style-303-false"}`}>
            <IconGoogle size={18} />
            Continue with Google
          </button>

          {/* Footer */}
          <p className="extracted-style-32">
            AI & DS Department • WiFi Presence Detection System
          </p>
        </div>
      </div>;
  }

  // =========================================================================
  // RENDER: MAIN DASHBOARD (Authenticated)
  // =========================================================================
  return <div className={`${lightMode ? "light-theme" : ""} extracted-style-33`}>
      {/* ========================================================================= */}
      {/* 1. LEFT SIDEBAR */}
      {/* ========================================================================= */}
      <aside className="extracted-style-34">
        <div>
          {/* Sidebar Header */}
          <div className="extracted-style-35">
            <div className="extracted-style-36">
              <div className="extracted-style-37">
                <IconWifi size={20} color="#fff" />
              </div>
              <div>
                <div className="extracted-style-38">
                  AI & <span className="extracted-style-39">DS Dept</span>
                </div>
                <div className="extracted-style-40">WiFi CSI Presence</div>
              </div>
            </div>

            <button onClick={() => setLightMode(!lightMode)} title={lightMode ? "Switch to Night Mode" : "Switch to Day Mode"} className="extracted-style-41">
              {lightMode ? <IconMoon size={18} /> : <IconSun size={18} />}
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="extracted-style-42">
            <div onClick={() => setActiveTab("monitor")} className={`${"extracted-style-43"} ${activeTab === "monitor" ? "dyn-style-304-true" : "dyn-style-304-false"}`}>
              <IconActivity size={16} /> Live Monitor
            </div>

            <div onClick={() => setActiveTab("settings")} className={`${"extracted-style-44"} ${activeTab === "settings" ? "dyn-style-305-true" : "dyn-style-305-false"}`}>
              <IconSettings size={16} /> Settings
            </div>
          </nav>
        </div>

        {/* Sidebar Footer with Live Oscilloscope */}
        <div className="extracted-style-45">
          <div className="extracted-style-46">
            <div className="extracted-style-47">
              <div className="extracted-style-48">
                <span className={presence ? "pulse-dot-green" : "pulse-dot-red"}></span>
                <span className="extracted-style-49">Space Occupancy</span>
              </div>
              <span className={`${"extracted-style-50"} ${presence ? "dyn-style-306-true" : "dyn-style-306-false"}`}>
                {presence ? "Occupied" : "Empty"}
              </span>
            </div>

            {/* Oscilloscope SVG Wave */}
            <svg width="100%" height="32" viewBox="0 0 170 32" className="extracted-style-51">
              <path d={generateSineWave()} fill="none" stroke={presence ? "#10b981" : "var(--text-secondary)"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={presence ? "path-presence-true" : "path-presence-false"} />
            </svg>
          </div>

          {/* Connection Mode Controls */}
          <div className="extracted-style-52">
            <label className="extracted-style-53">Connection Mode</label>
            <div className="extracted-style-54">
              <button onClick={() => setUseBackend(true)} className={`${"extracted-style-55"} ${useBackend ? "dyn-style-307-true" : "dyn-style-307-false"}`}>
                Backend
              </button>
              <button onClick={() => setUseBackend(false)} className={`${"extracted-style-56"} ${!useBackend ? "dyn-style-308-true" : "dyn-style-308-false"}`}>
                Local Sim
              </button>
            </div>
          </div>

          {/* User Profile & Logout */}
          <div className="extracted-style-57">
            <div className="extracted-style-58">
              {currentUser?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <div className="extracted-style-59">
              <div className="extracted-style-60">
                {currentUser?.name || "User"}
              </div>
              <div className="extracted-style-61">
                {currentUser?.email || ""}
              </div>
            </div>
            <button onClick={handleLogout} title="Sign Out" onMouseEnter={e => {
            (e.target as HTMLElement).style.opacity = "1";
            (e.target as HTMLElement).style.background = "rgba(239, 68, 68, 0.1)";
          }} onMouseLeave={e => {
            (e.target as HTMLElement).style.opacity = "0.5";
            (e.target as HTMLElement).style.background = "none";
          }} className="extracted-style-62">
              <IconLogout size={14} color="#ef4444" />
            </button>
          </div>
        </div>
      </aside>

      {/* ========================================================================= */}
      {/* 2. MAIN CONTENT AREA */}
      {/* ========================================================================= */}
      <main className="extracted-style-63">
        {/* Top Header */}
        <header className="extracted-style-64">
          <div>
            <h1 className="extracted-style-65">
              WiFi Human{" "}
              <span className="extracted-style-66">Presence Detection</span> —
              AI & DS Dept
            </h1>
            <p className="extracted-style-67">
              WiFi Channel State Information (CSI) & Human Presence Detection
            </p>
          </div>

          {/* Connection capsule indicator */}
          <div className="extracted-style-68">
            <span className={`extracted-style-69 ${useBackend ? (backendOnline ? "status-online" : "status-offline") : "status-simulation"}`}></span>
            <span className="extracted-style-70">
              {useBackend ? backendOnline ? "Live Server Connected" : "Server Offline - Attempting Reconnect" : "Local Simulation Mode"}
            </span>
          </div>
        </header>

        {/* Content Layout Grid */}
        {activeTab === "monitor" ? <div className="extracted-style-71">
            {/* Left Column: Visual radar state, gauge, override controls */}
            <div className="extracted-style-72">
              {/* Main Hero Radar Ring Card -> 3D Isometric Space Card */}
              <div className="glass-card extracted-style-73">
                {/* Title Header inside card */}
                <div className="extracted-style-74">
                  <h3 className="extracted-style-75">
                    3D Space Telemetry Model
                  </h3>
                  <span className={`extracted-style-76 ${presence ? "telemetry-active" : "telemetry-ambient"}`}>
                    {presence ? "Active CSI Distortions" : "Ambient CSI Mode"}
                  </span>
                </div>

                {/* 3D Isometric Room SVG */}
                <div className="extracted-style-77">
                  <svg viewBox="0 0 500 320" width="100%" height="100%" className="extracted-style-78">
                    <defs>
                      <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--accent-purple)" />
                      </marker>
                      <linearGradient id="wallLeftGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity={0.02} />
                        <stop offset="100%" stopColor="var(--accent-blue)" stopOpacity={0.1} />
                      </linearGradient>
                      <linearGradient id="wallRightGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-blue)" stopOpacity={0.05} />
                        <stop offset="100%" stopColor="var(--accent-blue)" stopOpacity={0.15} />
                      </linearGradient>
                      <linearGradient id="hodAvatarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-orange)" />
                        <stop offset="100%" stopColor="var(--accent-red)" />
                      </linearGradient>
                      <linearGradient id="staffAvatarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent-cyan)" />
                        <stop offset="100%" stopColor="var(--accent-blue)" />
                      </linearGradient>
                    </defs>

                    {/* 1. FLOOR DIAMOND BASE */}
                    <polygon points="250,110 420,195 250,280 80,195" fill="var(--svg-floor-fill)" stroke="var(--svg-floor-stroke)" strokeWidth="1.5" />

                    {/* Floor Grid Lines */}
                    <path d="M 122.5,173.75 L 292.5,258.75 M 165,152.5 L 335,237.5 M 207.5,131.25 L 377.5,216.25" stroke="var(--svg-grid-line)" strokeWidth="1" />
                    <path d="M 207.5,258.75 L 377.5,173.75 M 165,237.5 L 335,152.5 M 122.5,216.25 L 292.5,131.25" stroke="var(--svg-grid-line)" strokeWidth="1" />

                    {/* 2. GLASS WALLS */}
                    <polygon points="80,195 250,110 250,25 80,110" fill="url(#wallLeftGrad)" stroke="var(--svg-wall-stroke)" strokeWidth="1" />
                    <polygon points="250,110 420,195 420,110 250,25" fill="url(#wallRightGrad)" stroke="var(--svg-wall-stroke)" strokeWidth="1" />

                    {/* 3. OFFICE LAYOUT & PARTITIONS */}
                    {/* HOD cabin walls partition */}
                    <polygon points="80,195 180,145 250,180 150,230" fill="var(--svg-partition-fill)" stroke="var(--svg-partition-stroke)" strokeWidth="1.2" strokeDasharray="3,2" />
                    <text x="110" y="210" fontFamily="'Outfit', sans-serif" fontSize="8" fontWeight="600" fill="var(--svg-txt-purple)" transform="rotate(-15 110 210)">
                      HOD CABIN
                    </text>
                    <text x="300" y="180" fontFamily="'Outfit', sans-serif" fontSize="8" fontWeight="600" fill="var(--svg-txt-blue)" transform="rotate(-15 300 180)">
                      STAFF OFFICE
                    </text>

                    {/* 4. WIFI TRANSMITTER (ROUTER TX) */}
                    <g className="float-anim">
                      {presence && <>
                          <ellipse cx="250" cy="75" rx="35" ry="17.5" fill="none" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="1" className="wave-anim" />
                          <ellipse cx="250" cy="75" rx="35" ry="17.5" fill="none" stroke="rgba(6, 182, 212, 0.2)" strokeWidth="1" className="wave-delay-1" />
                          <ellipse cx="250" cy="75" rx="35" ry="17.5" fill="none" stroke="rgba(6, 182, 212, 0.1)" strokeWidth="1" className="wave-delay-2" />
                        </>}
                      {/* Router Body */}
                      <ellipse cx="250" cy="75" rx="14" ry="6" fill="var(--svg-device-bg)" stroke="#06b6d4" strokeWidth="1.2" />
                      <polygon points="250,68 258,72 250,76 242,72" fill="#06b6d4" />
                      {/* Antennas with glow */}
                      <line x1="245" y1="73" x2="240" y2="56" stroke="#06b6d4" strokeWidth="1.5" />
                      <line x1="255" y1="73" x2="260" y2="56" stroke="#06b6d4" strokeWidth="1.5" />
                      {/* Antenna Tip Glows */}
                      <circle cx="240" cy="56" r="2.5" fill="#22d3ee" />
                      <circle cx="240" cy="56" r="6" fill="none" stroke="#22d3ee" strokeWidth="0.75" className={`${presence ? "antenna-glow" : ""} ${presence ? "dyn-style-309-true" : "dyn-style-309-false"}`} />
                      <circle cx="240" cy="56" r="12" fill="none" stroke="#22d3ee" strokeWidth="0.5" className={`${presence ? "antenna-glow-delay" : ""} ${presence ? "dyn-style-310-true" : "dyn-style-310-false"}`} />

                      <circle cx="260" cy="56" r="2.5" fill="#22d3ee" />
                      <circle cx="260" cy="56" r="6" fill="none" stroke="#22d3ee" strokeWidth="0.75" className={`${presence ? "antenna-glow" : ""} ${presence ? "dyn-style-311-true" : "dyn-style-311-false"}`} />
                      <circle cx="260" cy="56" r="12" fill="none" stroke="#22d3ee" strokeWidth="0.5" className={`${presence ? "antenna-glow-delay" : ""} ${presence ? "dyn-style-312-true" : "dyn-style-312-false"}`} />

                      <text x="250" y="44" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="800" fill="var(--svg-txt-cyan)" textAnchor="middle" className="extracted-style-79">
                        ROUTER TX
                      </text>
                    </g>

                    {/* 5. WIFI RECEIVER (ROUTER RX) */}
                    <g>
                      {/* Receiver Body */}
                      <polygon points="235,264 265,264 258,276 242,276" fill="var(--svg-device-bg)" stroke="#8b5cf6" strokeWidth="1.2" />
                      {/* Blinking status dot on receiver */}
                      <circle cx="250" cy="270" r="2.5" fill={presence ? "#10b981" : "#f59e0b"} className={presence ? "status-dot-green" : "status-dot-amber"} />
                      <text x="250" y="289" fontFamily="'Inter', sans-serif" fontSize="9" fontWeight="800" fill="var(--svg-txt-purple)" textAnchor="middle" className="extracted-style-80">
                        RECEIVER RX
                      </text>
                    </g>

                    {/* 6. WIFI PROPAGATION DASHED SIGNAL PATHS (TX -> 9 occupants) */}
                    <g className="extracted-style-81">
                      <path d="M 250,75 L 145,185" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={presence ? "signal-path-active" : ""} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 210,135" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-82`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 255,125" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-83`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 290,135" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-84`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 330,145" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-85`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 210,175" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-86`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 250,195" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-87`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 290,215" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-88`} opacity={presence ? 0.8 : 0.3} />
                      <path d="M 250,75 L 330,205" fill="none" stroke={presence ? "#06b6d4" : "rgba(100, 116, 139, 0.15)"} strokeWidth={presence ? "1.3" : "0.8"} className={`${presence ? "signal-path-active" : ""} extracted-style-89`} opacity={presence ? 0.8 : 0.3} />
                    </g>

                    {/* 7. REFLECTED MULTIPATH RETURN PATHS (Occupants -> Receiver RX) */}
                    <g className="extracted-style-90">
                      <path d="M 145,185 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 210,135 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 255,125 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 290,135 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 330,145 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 210,175 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 250,195 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 290,215 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                      <path d="M 330,205 L 250,270" fill="none" stroke={presence ? "#8b5cf6" : "rgba(100, 116, 139, 0.1)"} strokeWidth={presence ? "1" : "0.6"} className={presence ? "signal-path-return" : ""} opacity={presence ? 0.75 : 0.2} />
                    </g>

                    {/* 8. 9 OCCUPANTS (Avatars & Pulsing Detection Rings) */}
                    {/* HOD SIR CABIN */}
                    <g transform="translate(145, 185)">
                      <circle cx="0" cy="0" r="8" fill="none" stroke={presence ? "#ec4899" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="8" fill="none" stroke={presence ? "#ec4899" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-anim extracted-style-91" opacity={presence ? 1 : 0.65}>
                        <polygon points="-12,5 12,-3 20,2 -4,10" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="0.75" />
                        <circle cx="0" cy="-10" r="5.5" fill="url(#hodAvatarGrad)" className={presence ? "dyn-style-313-true" : "dyn-style-313-false"} />
                        <path d="M -8.5,0 Q -8.5,-6 0,-6 Q 8.5,-6 8.5,0 Z" fill="url(#hodAvatarGrad)" />
                        <polygon points="-2.5,-15 0,-12 2.5,-15 1.5,-11 -1.5,-11" fill="#f59e0b" />
                        <text x="0" y="-19" fontFamily="'Inter', sans-serif" fontSize="7.5" fontWeight="800" fill="#f59e0b" textAnchor="middle">
                          HOD Sir
                        </text>
                      </g>
                    </g>

                    {/* STAFF 1 */}
                    <g transform="translate(210, 135)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-delay-1 extracted-style-92" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 1
                        </text>
                      </g>
                    </g>

                    {/* STAFF 2 */}
                    <g transform="translate(255, 125)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-delay-2 extracted-style-93" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 2
                        </text>
                      </g>
                    </g>

                    {/* STAFF 3 */}
                    <g transform="translate(290, 135)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-delay-3 extracted-style-94" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 3
                        </text>
                      </g>
                    </g>

                    {/* STAFF 4 */}
                    <g transform="translate(330, 145)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-anim extracted-style-95" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 4
                        </text>
                      </g>
                    </g>

                    {/* STAFF 5 */}
                    <g transform="translate(210, 175)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-delay-1 extracted-style-96" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 5
                        </text>
                      </g>
                    </g>

                    {/* STAFF 6 */}
                    <g transform="translate(250, 195)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-delay-2 extracted-style-97" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 6
                        </text>
                      </g>
                    </g>

                    {/* STAFF 7 */}
                    <g transform="translate(290, 215)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-delay-3 extracted-style-98" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 7
                        </text>
                      </g>
                    </g>

                    {/* STAFF 8 */}
                    <g transform="translate(330, 205)">
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.2)"} strokeWidth="1" className={presence ? "pulsing-ring" : ""} />
                      <circle cx="0" cy="0" r="7" fill="none" stroke={presence ? "#10b981" : "rgba(100, 116, 139, 0.1)"} strokeWidth="1" className={presence ? "pulsing-ring-delay" : ""} />
                      <g className="float-anim extracted-style-99" opacity={presence ? 1 : 0.6}>
                        <polygon points="-10,4 10,-2 16,2 -4,8" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="0.5" />
                        <circle cx="0" cy="-9" r="4.5" fill="url(#staffAvatarGrad)" />
                        <path d="M -7,0 Q -7,-5 0,-5 Q 7,-5 7,0 Z" fill="url(#staffAvatarGrad)" />
                        <text x="0" y="-17" fontFamily="'Inter', sans-serif" fontSize="7" fontWeight="600" fill="var(--svg-txt-cyan)" textAnchor="middle">
                          Staff 8
                        </text>
                      </g>
                    </g>

                    {/* 9. CSI ANALYSIS FLOATING BUBBLE CARD WITH SPECTRAL BARS */}
                    <g className="float-delay">
                      <rect x="295" y="222" width="145" height="48" rx="8" fill="var(--svg-card-fill)" stroke="var(--svg-card-stroke)" strokeWidth="1.25" className="extracted-style-100" />
                      <text x="367.5" y="234" fontFamily="'Outfit', sans-serif" fontSize="8.5" fontWeight="700" fill="var(--svg-txt-purple)" textAnchor="middle">
                        CSI Subcarrier Analysis
                      </text>

                      <g opacity={presence ? 1 : 0.45} className="extracted-style-101">
                        <rect x="333" y={presence ? 262 - 8 : 260} width="2.5" height={presence ? 8 : 2} fill="var(--svg-txt-purple)" className={`${presence ? "csi-bar" : ""} extracted-style-102`} rx="0.5" />
                        <rect x="339" y={presence ? 262 - 16 : 260} width="2.5" height={presence ? 16 : 2} fill="var(--svg-txt-purple)" className={`${presence ? "csi-bar" : ""} extracted-style-103`} rx="0.5" />
                        <rect x="345" y={presence ? 262 - 12 : 260} width="2.5" height={presence ? 12 : 2} fill="var(--svg-txt-purple)" className={`${presence ? "csi-bar" : ""} extracted-style-104`} rx="0.5" />
                        <rect x="351" y={presence ? 262 - 22 : 260} width="2.5" height={presence ? 22 : 2} fill="var(--svg-txt-purple)" className={`${presence ? "csi-bar" : ""} extracted-style-105`} rx="0.5" />
                        <rect x="357" y={presence ? 262 - 6 : 260} width="2.5" height={presence ? 6 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-106`} rx="0.5" />
                        <rect x="363" y={presence ? 262 - 18 : 260} width="2.5" height={presence ? 18 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-107`} rx="0.5" />
                        <rect x="369" y={presence ? 262 - 24 : 260} width="2.5" height={presence ? 24 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-108`} rx="0.5" />
                        <rect x="375" y={presence ? 262 - 14 : 260} width="2.5" height={presence ? 14 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-109`} rx="0.5" />
                        <rect x="381" y={presence ? 262 - 10 : 260} width="2.5" height={presence ? 10 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-110`} rx="0.5" />
                        <rect x="387" y={presence ? 262 - 20 : 260} width="2.5" height={presence ? 20 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-111`} rx="0.5" />
                        <rect x="393" y={presence ? 262 - 7 : 260} width="2.5" height={presence ? 7 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-112`} rx="0.5" />
                        <rect x="399" y={presence ? 262 - 13 : 260} width="2.5" height={presence ? 13 : 2} fill="var(--svg-txt-blue)" className={`${presence ? "csi-bar" : ""} extracted-style-113`} rx="0.5" />
                      </g>
                      <path d="M 295,246 L 265,268" fill="none" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="1" strokeDasharray="2,2" markerEnd="url(#arrow)" />
                    </g>

                    {/* 10. ROOM STATUS CARD */}
                    <g>
                      <rect x="325" y="16" width="145" height="75" rx="8" fill="var(--svg-status-fill)" stroke={presence ? "rgba(16, 185, 129, 0.35)" : "var(--svg-status-stroke)"} strokeWidth="1.25" className="extracted-style-114" />
                      <text x="337" y="31" fontFamily="'Outfit', sans-serif" fontSize="10" fontWeight="700" fill="var(--text-primary)">
                        AI & DS Staff Room
                      </text>

                      <circle cx="342" cy="44" r="3" fill={presence ? "#ec4899" : "var(--text-muted)"} />
                      <text x="351" y="47" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="500" fill="var(--text-secondary)">
                        HOD Sir:{" "}
                        <tspan fill={presence ? "#ec4899" : "var(--text-muted)"} fontWeight="600">
                          {presence ? "Present" : "Absent"}
                        </tspan>
                      </text>

                      <circle cx="342" cy="58" r="3" fill={presence ? "#10b981" : "var(--text-muted)"} />
                      <text x="351" y="61" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="500" fill="var(--text-secondary)">
                        Staff Office:{" "}
                        <tspan fill={presence ? "#10b981" : "var(--text-muted)"} fontWeight="600">
                          {presence ? "8 Present" : "Vacant"}
                        </tspan>
                      </text>

                      <circle cx="342" cy="72" r="3" fill={presence ? "#06b6d4" : "var(--text-muted)"} />
                      <text x="351" y="75" fontFamily="'Inter', sans-serif" fontSize="8.5" fontWeight="500" fill="var(--text-secondary)">
                        Occupancy:{" "}
                        <tspan fill={presence ? "#06b6d4" : "var(--text-muted)"} fontWeight="600">
                          {presence ? "9/9 Active" : "0/9 Active"}
                        </tspan>
                      </text>
                    </g>
                  </svg>
                </div>

                {/* Status Text Block */}
                <div className="extracted-style-115">
                  <div className={`${"extracted-style-116"} ${presence ? "dyn-style-314-true" : "dyn-style-314-false"}`}>
                    {presence ? "Occupied" : "Empty"}
                  </div>
                  <div className="extracted-style-117">
                    <span>Confidence:</span>
                    <span className={`${"extracted-style-118"} ${presence ? "dyn-style-315-true" : "dyn-style-315-false"}`}>
                      {confidence}%
                    </span>
                  </div>
                </div>
              </div>

              {/* RSSI Signal Gauge Card */}
              <div className="glass-card extracted-style-119">
                <div className="extracted-style-120">
                  <div>
                    <h3 className="extracted-style-121">
                      Live Signal{" "}
                      <span className="extracted-style-122">Strength</span>{" "}
                      (RSSI)
                    </h3>
                    <p className="extracted-style-123">{getRssiLabel(rssi)}</p>
                  </div>
                  <span className="extracted-style-124">
                    {rssi} <span className="extracted-style-125">dBm</span>
                  </span>
                </div>

                {/* Progress Bar Gauge */}
                <div className="extracted-style-126">
                  <div {...{ style: {
                width: `${Math.max(0, Math.min(100, (rssi + 95) / 65 * 100))}%`,
                background: `linear-gradient(90deg, ${presence ? "var(--accent-blue) 0%, var(--accent-green)" : "#475569 0%, var(--accent-blue)"} 100%)`
              } }} className="extracted-style-127" />

                  {/* Threshold Marker lines */}
                  <div {...{ style: {
                left: `${(threshold + 95) / 65 * 100}%`
              } }} title={`Detection Threshold (${threshold} dBm)`} className="extracted-style-128" />
                </div>
                <div className="extracted-style-129">
                  <span>-95 dBm (Empty/Noise)</span>
                  <span className="extracted-style-130">
                    Threshold ({threshold} dBm)
                  </span>
                  <span>-30 dBm (Strong Signal)</span>
                </div>
              </div>

              {/* Simulation & Override Control Panel */}
              <div className="glass-card extracted-style-131">
                <h3 className="extracted-style-132">
                  Simulation &{" "}
                  <span className="extracted-style-133">Control Deck</span>
                </h3>

                <div className="extracted-style-134">
                  {/* Manual Override Controls */}
                  <div>
                    <h4 className="extracted-style-135">Manual Override</h4>
                    <div className="extracted-style-136">
                      <div className="extracted-style-137">
                        <button onClick={() => handleOverride(true)} className={`${"extracted-style-138"} ${isOverrideActive && overridePresence ? "dyn-style-316-true" : "dyn-style-316-false"}`}>
                          Force Occupied
                        </button>
                        <button onClick={() => handleOverride(false)} className={`${"extracted-style-139"} ${isOverrideActive && !overridePresence ? "dyn-style-317-true" : "dyn-style-317-false"}`}>
                          Force Empty
                        </button>
                      </div>

                      {isOverrideActive && <button onClick={handleClearOverride} className="extracted-style-140">
                          Release Override (Auto Mode)
                        </button>}
                    </div>
                  </div>

                  {/* Simulation Control Options */}
                  <div className="extracted-style-141">
                    <h4 className="extracted-style-142">Simulation Engine</h4>
                    <div className="extracted-style-143">
                      <div>
                        <div className="extracted-style-144">
                          Auto Simulator
                        </div>
                        <div className="extracted-style-145">
                          {isSimulationActive ? "Fluctuating readings" : "Engine paused"}
                        </div>
                      </div>

                      <button onClick={() => handleToggleSimulation(!isSimulationActive)} className={`${"extracted-style-146"} ${isSimulationActive ? "dyn-style-318-true" : "dyn-style-318-false"}`}>
                        {isSimulationActive ? "Pause" : "Start"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: History chart, Timeline events log */}
            <div className="extracted-style-147">
              {/* Live Chart Visualiser */}
              <div className="glass-card extracted-style-148">
                <div className="extracted-style-149">
                  <IconHistory size={18} color="var(--accent-blue)" />
                  <h3 className="extracted-style-150">
                    Live Signal{" "}
                    <span className="extracted-style-151">History</span> (Last
                    20 Readings)
                  </h3>
                </div>

                {/* Area Chart Container */}
                <div className="extracted-style-152">
                  {history.length === 0 ? <div className="extracted-style-153">
                      Awaiting telemetry data...
                    </div> : <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={history} margin={{
                  top: 10,
                  right: 10,
                  left: -25,
                  bottom: 0
                }}>
                        <defs>
                          <linearGradient id="colorRssi" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.4} />
                            <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                        <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={9} />
                        <YAxis domain={[-100, -30]} stroke="var(--text-muted)" fontSize={9} ticks={[-90, -75, -60, -45, -30]} />
                        <Tooltip contentStyle={{
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--glass-border)",
                    color: "var(--text-primary)",
                    borderRadius: "8px",
                    fontSize: "11px"
                  }} />
                        <Area type="monotone" dataKey="rssi" name="RSSI (dBm)" stroke="var(--accent-blue)" strokeWidth={2} fillOpacity={1} fill="url(#colorRssi)" />
                      </AreaChart>
                    </ResponsiveContainer>}
                </div>
              </div>

              {/* System Administration Card */}
              <div className="glass-card extracted-style-154">
                <div className="extracted-style-155">
                  <div className="extracted-style-156">
                    <span className="extracted-style-157">🔑</span>
                    <h3 className="extracted-style-158">
                      System{" "}
                      <span className="extracted-style-159">
                        Administration
                      </span>
                    </h3>
                  </div>
                  <span className="extracted-style-160">HOD Admin</span>
                </div>

                {/* Admin Profile Details — HOD Sir */}
                <div className="extracted-style-161">
                  <div className="extracted-style-162">
                    <div className="extracted-style-163">👤</div>
                    <span className="extracted-style-164"></span>
                  </div>

                  <div className="extracted-style-165">
                    <div className="extracted-style-166">HOD Sir</div>
                    <div className="extracted-style-167">
                      <span>Head of Department</span>
                      <span className="extracted-style-168"></span>
                      <span className="extracted-style-169">HOD Admin</span>
                    </div>
                  </div>
                  <span className="extracted-style-170">👑 HOD</span>
                </div>

                {/* Admin Action Deck Grid */}
                <div className="extracted-style-171">
                  <button onClick={async () => {
                const timeStr = new Date().toLocaleTimeString();
                if (useBackend && backendOnline) {
                  try {
                    const response = await fetch("http://localhost:8000/control/database/seed", {
                      method: "POST"
                    });
                    const data = await response.json();
                    if (data.success) {
                      alert(`Database seed completed: ${data.count} sample detections seeded.`);
                      setEvents(prev => [`🔄 [Admin] Database reseeded with ${data.count} samples via API at ${timeStr}`, ...prev.slice(0, 19)]);
                    } else {
                      alert("Failed to seed database.");
                    }
                  } catch (err) {
                    console.error(err);
                    alert("API error: Failed to seed database.");
                  }
                } else {
                  setHistory([{
                    rssi: -45,
                    presence: true,
                    confidence: 95,
                    time: new Date(Date.now() - 50 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -48,
                    presence: true,
                    confidence: 92,
                    time: new Date(Date.now() - 40 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -60,
                    presence: true,
                    confidence: 80,
                    time: new Date(Date.now() - 30 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -82,
                    presence: false,
                    confidence: 15,
                    time: new Date(Date.now() - 20 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -88,
                    presence: false,
                    confidence: 5,
                    time: new Date(Date.now() - 10 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -42,
                    presence: true,
                    confidence: 98,
                    time: new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }]);
                  setEvents(prev => [`🔄 [Admin] Local mock logs reseeded at ${timeStr}`, ...prev.slice(0, 19)]);
                  alert("Local Simulation reseeded successfully.");
                }
              }} className="extracted-style-172">
                    Reseed Telemetry Logs
                  </button>

                  <button onClick={() => {
                setEvents([]);
                alert("Local Event Log timeline cleared.");
              }} className="extracted-style-173">
                    Clear Event Feed
                  </button>
                </div>

                {/* Trigger burst button */}
                <button onClick={() => {
              const timeStr = new Date().toLocaleTimeString();
              setRssi(-41);
              setPresence(true);
              setConfidence(98);
              setEvents(prev => [`⚡ [Admin] Manual signal burst injected: RSSI -41 dBm (Occupied) at ${timeStr}`, ...prev.slice(0, 19)]);
              alert("RSSI signal burst injected successfully! Reading updated to -41 dBm.");
            }} className="extracted-style-174">
                  Inject Telemetry Signal Burst (-41 dBm)
                </button>
              </div>

              {/* Audit Logs events feed */}
              <div className="glass-card extracted-style-175">
                <h3 className="extracted-style-176">
                  <span>📋</span> Event Log &{" "}
                  <span className="extracted-style-177">Detection Audit</span>
                </h3>

                <div className="extracted-style-178">
                  {events.length === 0 ? <div className="extracted-style-179">
                      No events registered yet. Fluctuations in RSSI will update
                      this log.
                    </div> : events.map((evt, idx) => <div key={idx} className="fade-in extracted-style-180">
                        {evt}
                      </div>)}
                </div>
              </div>
            </div>
          </div> /* Settings Layout Panel */ : <div className="extracted-style-181">
            {/* Left Column Stack */}
            <div className="extracted-style-182">
              {/* Left Card: Connection & Simulation Deck */}
              <div className="glass-card extracted-style-183">
                <h2 className="extracted-style-184">
                  Sensing{" "}
                  <span className="extracted-style-185">Configuration</span>
                </h2>

                {/* Connection Mode */}
                <div className="extracted-style-186">
                  <label className="extracted-style-187">Connection Mode</label>
                  <div className="extracted-style-188">
                    <button onClick={() => setUseBackend(true)} className={`${"extracted-style-189"} ${useBackend ? "dyn-style-319-true" : "dyn-style-319-false"}`}>
                      Live Backend API (DB Sync)
                    </button>
                    <button onClick={() => setUseBackend(false)} className={`${"extracted-style-190"} ${!useBackend ? "dyn-style-320-true" : "dyn-style-320-false"}`}>
                      Standalone Client Simulation
                    </button>
                  </div>
                </div>

                {/* Simulator Control */}
                <div className="extracted-style-191">
                  <h3 className="extracted-style-192">Simulation Engine</h3>
                  <p className="extracted-style-193">
                    Simulates raw WiFi CSI RSSI data walks. Toggle
                    auto-generation or use manual overrides below.
                  </p>

                  <div className="extracted-style-194">
                    <button onClick={() => handleToggleSimulation(!isSimulationActive)} className={`${"extracted-style-195"} ${isSimulationActive ? "dyn-style-321-true" : "dyn-style-321-false"}`}>
                      {isSimulationActive ? "Pause Auto Simulator" : "Start Auto Simulator"}
                    </button>
                  </div>
                </div>

                {/* Manual Testing Overrides */}
                <div className="extracted-style-196">
                  <h3 className="extracted-style-197">Testing Overrides</h3>
                  <p className="extracted-style-198">
                    Force occupancy or vacancy states to test telemetry routing
                    and dash flows.
                  </p>

                  <div className="extracted-style-199">
                    <button onClick={() => handleOverride(true)} className={`${"extracted-style-200"} ${isOverrideActive && overridePresence ? "dyn-style-322-true" : "dyn-style-322-false"}`}>
                      Force Occupied
                    </button>
                    <button onClick={() => handleOverride(false)} className={`${"extracted-style-201"} ${isOverrideActive && !overridePresence ? "dyn-style-323-true" : "dyn-style-323-false"}`}>
                      Force Empty
                    </button>
                  </div>

                  {isOverrideActive && <button onClick={handleClearOverride} className="extracted-style-202">
                      Release Override (Revert to Auto)
                    </button>}
                </div>
              </div>

              {/* KNN Machine Learning Playground Card */}
              <div className="glass-card extracted-style-203">
                <h2 className="extracted-style-204">
                  <span>🤖</span> ML Classifiers{" "}
                  <span className="extracted-style-205">Playground</span>
                </h2>

                <p className="extracted-style-206">
                  Compare real-time predictions of a K-Nearest Neighbors model
                  (K=2) and a TensorFlow.js Neural Network (ANN) trained on the
                  same 3-antenna RSSI vectors:
                </p>

                {/* Training set table */}
                <div className="extracted-style-207">
                  <div className="extracted-style-208">
                    <span>Antenna Vectors [Ant1, Ant2, Ant3]</span>
                    <span>Target Class</span>
                  </div>
                  <div className="extracted-style-209">
                    <span>[-85, -84, -86] (Empty Room)</span>
                    <span className="extracted-style-210">0 (Empty)</span>
                  </div>
                  <div className="extracted-style-211">
                    <span>[-88, -87, -89] (Empty Room)</span>
                    <span className="extracted-style-212">0 (Empty)</span>
                  </div>
                  <div className="extracted-style-213">
                    <span>[-45, -52, -48] (Occupied Cabin)</span>
                    <span className="extracted-style-214">1 (Occupied)</span>
                  </div>
                  <div className="extracted-style-215">
                    <span>[-42, -49, -46] (Occupied Cabin)</span>
                    <span className="extracted-style-216">1 (Occupied)</span>
                  </div>
                </div>

                {/* Sliders for Test Vector */}
                <div className="extracted-style-217">
                  <h4 className="extracted-style-218">Test Vector Inputs</h4>

                  {/* Antenna 1 */}
                  <div className="extracted-style-219">
                    <div className="extracted-style-220">
                      <span className="extracted-style-221">
                        Antenna 1 RSSI
                      </span>
                      <span className="extracted-style-222">{knnAnt1} dBm</span>
                    </div>
                    <input type="range" min="-95" max="-30" value={knnAnt1} title="Antenna 1 RSSI" aria-label="Antenna 1 RSSI" onChange={e => setKnnAnt1(parseInt(e.target.value))} className="extracted-style-223" />
                  </div>

                  {/* Antenna 2 */}
                  <div className="extracted-style-224">
                    <div className="extracted-style-225">
                      <span className="extracted-style-226">
                        Antenna 2 RSSI
                      </span>
                      <span className="extracted-style-227">{knnAnt2} dBm</span>
                    </div>
                    <input type="range" min="-95" max="-30" value={knnAnt2} title="Antenna 2 RSSI" aria-label="Antenna 2 RSSI" onChange={e => setKnnAnt2(parseInt(e.target.value))} className="extracted-style-228" />
                  </div>

                  {/* Antenna 3 */}
                  <div className="extracted-style-229">
                    <div className="extracted-style-230">
                      <span className="extracted-style-231">
                        Antenna 3 RSSI
                      </span>
                      <span className="extracted-style-232">{knnAnt3} dBm</span>
                    </div>
                    <input type="range" min="-95" max="-30" value={knnAnt3} title="Antenna 3 RSSI" aria-label="Antenna 3 RSSI" onChange={e => setKnnAnt3(parseInt(e.target.value))} className="extracted-style-233" />
                  </div>
                </div>

                {/* Classify Button */}
                <button onClick={handleKnnPredict} disabled={knnLoading} className="extracted-style-234">
                  {knnLoading ? "Running Classifiers..." : "Classify Test Reading"}
                </button>

                {/* Result Indicator */}
                {predictionResult && <div className="extracted-style-235">
                    <div className="extracted-style-236">
                      Classifier Results (
                      {predictionResult.fromBackend ? "Backend API" : "Local Heuristic Engine"}
                      )
                    </div>

                    <div className="extracted-style-237">
                      {/* KNN Model */}
                      <div className={`extracted-style-238 ${predictionResult.knn.presence ? "knn-presence-true" : "knn-presence-false"}`}>
                        <div className="extracted-style-239">
                          KNN Classifier
                        </div>
                        <div className={`${"extracted-style-240"} ${predictionResult.knn.presence ? "dyn-style-324-true" : "dyn-style-324-false"}`}>
                          {predictionResult.knn.label.toUpperCase()}
                        </div>
                        <div className="extracted-style-241">
                          K = 2 Neighbors
                        </div>
                      </div>

                      {/* TensorFlow.js Model */}
                      <div className={`extracted-style-242 ${predictionResult.tfjs.presence ? "knn-presence-true" : "knn-presence-false"}`}>
                        <div className="extracted-style-243">
                          TensorFlow.js (ANN)
                        </div>
                        <div className={`${"extracted-style-244"} ${predictionResult.tfjs.presence ? "dyn-style-325-true" : "dyn-style-325-false"}`}>
                          {predictionResult.tfjs.label.toUpperCase()}
                        </div>
                        <div className="extracted-style-245">
                          Conf: {predictionResult.tfjs.confidence}%
                        </div>
                      </div>
                    </div>

                    <div className="extracted-style-246">
                      Input Vector: [{predictionResult.rssiVector.join(", ")}]
                    </div>
                  </div>}
              </div>
            </div>

            {/* Right Column Stack */}
            <div className="extracted-style-247">
              {/* Right Card: Algorithm & System Parameters */}
              <div className="glass-card extracted-style-248">
                <h2 className="extracted-style-249">
                  Algorithm &{" "}
                  <span className="extracted-style-250">System Parameters</span>
                </h2>

                {/* RSSI Threshold Slider */}
                <div className="extracted-style-251">
                  <div className="extracted-style-252">
                    <label className="extracted-style-253">
                      Detection Threshold (dBm)
                    </label>
                    <span className="extracted-style-254">{threshold} dBm</span>
                  </div>
                  <p className="extracted-style-255">
                    RSSI values higher than this threshold signify active human
                    presence. Default is -60 dBm.
                  </p>
                  <input type="range" min="-90" max="-40" value={threshold} title="Detection Threshold" aria-label="Detection Threshold" onChange={e => setThreshold(parseInt(e.target.value))} className="extracted-style-256" />
                  <div className="extracted-style-257">
                    <span>-90 dBm (Very Sensitive)</span>
                    <span>-40 dBm (Less Sensitive)</span>
                  </div>
                </div>

                {/* Diagnostic Information */}
                <div className="extracted-style-258">
                  <h3 className="extracted-style-259">System Diagnostics</h3>
                  <div className="extracted-style-260">
                    <div className="extracted-style-261">
                      <span className="extracted-style-262">
                        Active Occupants:
                      </span>
                      <span className="extracted-style-263">
                        {presence ? "9 (HOD + 8 Staff)" : "0"}
                      </span>
                    </div>
                    <div className="extracted-style-264">
                      <span className="extracted-style-265">
                        Live Signal RSSI:
                      </span>
                      <span className="extracted-style-266">{rssi} dBm</span>
                    </div>
                    <div className="extracted-style-267">
                      <span className="extracted-style-268">
                        Current Confidence:
                      </span>
                      <span className={`${"extracted-style-269"} ${presence ? "dyn-style-326-true" : "dyn-style-326-false"}`}>
                        {confidence}%
                      </span>
                    </div>
                    <div className="extracted-style-270">
                      <span className="extracted-style-271">
                        CSI Telemetry Channels:
                      </span>
                      <span className="extracted-style-272">
                        12 Subcarriers
                      </span>
                    </div>
                  </div>
                </div>

                {/* Seed / Reset DB Utility */}
                <div className="extracted-style-273">
                  <h3 className="extracted-style-274">Database Utilities</h3>
                  <p className="extracted-style-275">
                    Clear telemetry logs or reseed database with sample
                    detection entries.
                  </p>
                  <button onClick={async () => {
                const timeStr = new Date().toLocaleTimeString();
                if (useBackend && backendOnline) {
                  try {
                    const response = await fetch("http://localhost:8000/control/database/seed", {
                      method: "POST"
                    });
                    const data = await response.json();
                    if (data.success) {
                      alert(`Database seed completed: ${data.count} sample detections seeded.`);
                      setEvents(prev => [`🔄 Database reseeded with ${data.count} sample detections via API at ${timeStr}`, ...prev.slice(0, 19)]);
                    } else {
                      alert("Failed to seed database.");
                    }
                  } catch (err) {
                    console.error("Failed to seed database:", err);
                    alert("API error: Failed to seed database.");
                  }
                } else {
                  // Local Mock Seeding (updates local history / logs)
                  setHistory([{
                    rssi: -45,
                    presence: true,
                    confidence: 95,
                    time: new Date(Date.now() - 50 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -48,
                    presence: true,
                    confidence: 92,
                    time: new Date(Date.now() - 40 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -60,
                    presence: true,
                    confidence: 80,
                    time: new Date(Date.now() - 30 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -82,
                    presence: false,
                    confidence: 15,
                    time: new Date(Date.now() - 20 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -88,
                    presence: false,
                    confidence: 5,
                    time: new Date(Date.now() - 10 * 60000).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }, {
                    rssi: -42,
                    presence: true,
                    confidence: 98,
                    time: new Date().toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      second: "2-digit"
                    })
                  }]);
                  alert("Local Simulation database seeded with 6 sample logs.");
                  setEvents(prev => [`🔄 Local simulation logs reseeded with sample logs at ${timeStr}`, ...prev.slice(0, 19)]);
                }
              }} className="extracted-style-276">
                    Reseed Database Logs
                  </button>
                </div>
              </div>
            </div>
          </div>}

        {/* Footer timestamp */}
        <footer className="extracted-style-277">
          <span>WiFi ATTENUATION TELEMETRY</span>
          <span>LAST Telemetry PACKET: {timestamp || "N/A"}</span>
        </footer>
      </main>
    </div>;
}
export default App;