const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let requests = [];
let nextId = 1;

app.get("/api/requests", (req, res) => {
  res.json(requests);
});

app.post("/api/requests", (req, res) => {
  const { type, text, region, urgency } = req.body;
  const r = { id: nextId++, type, text, region, urgency, createdAt: new Date().toISOString() };
  requests.push(r);
  res.status(201).json(r);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log("API running on http://localhost:" + PORT);
});
