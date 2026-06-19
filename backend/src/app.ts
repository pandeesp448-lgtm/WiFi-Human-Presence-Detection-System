import express from "express";
import { applyMiddleware } from "./middleware";
import detectionRoutes from "./routes/detection.routes";

const app = express();

// Apply middleware
applyMiddleware(app);

// Register routes
app.use("/", detectionRoutes);

export default app;
