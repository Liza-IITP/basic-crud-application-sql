const express = require("express");
const { pool } = require("../db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT COUNT(*) AS count FROM users");
    const count = rows[0]?.count || 0;
    res.render("home", { count });
  } catch (err) {
    next(err);
  }
});

module.exports = { router };
