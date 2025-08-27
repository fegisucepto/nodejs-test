const express = require("express");
const os = require("os");

const app = express();
const port = 3000;

app.get("/api/hostname", (req, res) => {
  res.json({
    hostname: os.hostname(),
  });
});

app.get("/", (req, res) => {
  res.send("Cek hostname di endpoint: /api/hostname");
});

app.listen(port, () => {
  console.log(`✅ Server berjalan di http://localhost:${port}`);
});

