import express from "express";
import cors from "cors";
import assessmentRouter from "./routes/assessment.routes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
  })
);

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "Assessment API running",
  });
});

app.use("/api/assessment", assessmentRouter);

export default app;