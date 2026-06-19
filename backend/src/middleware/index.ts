import cors from "cors";
import express, { Application } from "express";

const ALLOWED_ORIGINS = [
  "http://localhost:5173",  // Vite dev server
  "http://127.0.0.1:5173",
  "http://localhost:4173",  // Vite preview
  "http://localhost:3000",  // fallback CRA
];

/**
 * Apply all middleware to the Express application.
 */
export function applyMiddleware(app: Application): void {
  app.use(
    cors({
      origin: (origin, callback) => {
        // Allow requests with no origin (e.g. curl, Postman) or from allowed list
        if (!origin || ALLOWED_ORIGINS.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`CORS blocked for origin: ${origin}`));
        }
      },
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );
  app.use(express.json());
}
