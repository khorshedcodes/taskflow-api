const express = require("express");
const pool = require("./db/pool");
const authRouter = require("./routes/auth.routers");

const app = express();

//middleware
app.use(express.json());
app.use("/api/auth", authRouter);

// check health

app.get("/api/health", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.send(`Api is live. db time - ${result.rows[0].now}`);
});

module.exports = app;
