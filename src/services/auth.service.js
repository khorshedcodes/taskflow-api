const pool = require("../db/pool");
const bcrypt = require("bcrypt");
const AppError = require("../errors/AppErorr");

const register = async (data) => {
  // check if email has duplicated
  const result = await pool.query(
    "SELECT id,email FROM users WHERE email= $1",
    [data.email],
  );
  if (result.rows.length > 0) {
    throw new AppError("Email already exits.", 409);
  }

  // create password hash
  const hashed_pass = await bcrypt.hash(data.password, 12);
  // save in db
  const userRow = await pool.query(
    "INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING id,name,email,role,created_at",
    [data.name, data.email, hashed_pass],
  );

  // response
  return userRow.rows[0];
};

module.exports = { register };
