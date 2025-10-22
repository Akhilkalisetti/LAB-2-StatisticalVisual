import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import { getDistribution } from "./src/Controllers/distributionController.js";
import { runHypothesisTest } from "./src/Controllers/hypothesisController.js";
import { runRegression } from "./src/Controllers/regressionController.js";


const app = express();
const PORT = 5000;


// For __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(bodyParser.json());

// API endpoints
app.post("/api/distribution", getDistribution);
app.post("/api/hypothesis-test", runHypothesisTest);
app.post("/api/regression", runRegression);

// Serve static files from dist
app.use(express.static(path.join(__dirname, "dist")));

// Serve index.html for all non-API routes
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// Error handler
app.use((err, req, res) => {
  res.status(500).json({ error: err.message || "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});