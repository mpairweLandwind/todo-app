import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config/config";
import { errorHandler } from "./middleware/errorHandler";
import taskRoutes from "./routes/task.routes";

const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(
  cors({
    origin: config.frontendUrl,
    credentials: true,
  })
); // CORS
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(morgan("dev")); // Logging

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API Routes
app.use("/api/tasks", taskRoutes);

// Error handling
app.use(errorHandler);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(` Backend server running on http://localhost:${PORT}`);
  console.log(` Environment: ${config.nodeEnv}`);
  console.log(` Frontend URL: ${config.frontendUrl}`);
});

export default app;
