
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("CryptoKingAI Backend is Running");
});

app.post("/api/ai-insight", async (req, res) => {
  const { prompt } = req.body;
  // Simulated AI response
  res.json({ insight: `AI Insight for prompt: ${prompt}` });
});

app.post("/api/score-token", async (req, res) => {
  const { token } = req.body;
  // Simulated token score
  res.json({
    score: 87,
    verdict: "High Potential",
    details: { liquidity: "Locked", rugRisk: "Low", hype: "High" },
  });
});

app.get("/api/leaderboard", (req, res) => {
  res.json({
    tokens: [
      { name: "PepeCoin", score: 92, rugRisk: "Low", momentum: "Rising", address: "PEPE123" },
      { name: "Dogelet", score: 88, rugRisk: "Medium", momentum: "Stable", address: "DOGE456" },
    ],
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
