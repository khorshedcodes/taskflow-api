const express = require("express");

const route = express.Router();
const authControllers = require("../controllers/auth.controllers");

route.post("/register", authControllers.register);

module.exports = route;
