const express = require("express");
const pool = require("./db/pool");

const app = express();

app.get("/api/health", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.send(`Api is live. db time - ${result.rows[0].now}`);
});

module.exports = app;
