const fs = require("fs");
const path = require("path");
const pool = require("./pool");

const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf-8");

async function runSchema() {
  await pool.query(schema);
}

runSchema()
  .then(() => console.log("Created tables successfully"))
  .catch((error) => console.error("Error while creating schema:", error));
