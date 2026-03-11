const crypto = require("crypto");
const express = require("express");
const { pool } = require("../db");

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT id, username, email FROM users ORDER BY username");
    res.render("users", { users: rows });
  } catch (err) {
    next(err);
  }
});

router.get("/new", (req, res) => {
  res.render("new");
});

router.post("/", async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const id = crypto.randomUUID();
    const query = "INSERT INTO users (id, username, email, password) VALUES (?, ?, ?, ?)";
    await pool.query(query, [id, username, email, password]);
    res.redirect("/user");
  } catch (err) {
    next(err);
  }
});

router.get("/:id/edit", async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query("SELECT id, username, email, password FROM users WHERE id = ?", [id]);
    const user = rows[0];
    if (!user) {
      return res.status(404).render("404");
    }
    res.render("update", { user });
  } catch (err) {
    next(err);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { username, email, password, currentPassword } = req.body;

    const [rows] = await pool.query("SELECT id, username, email, password FROM users WHERE id = ?", [id]);
    const user = rows[0];

    if (!user) {
      return res.status(404).render("404");
    }

    if (user.password !== currentPassword) {
      return res.render("update", {
        user,
        error: "Incorrect password. Update not allowed."
      });
    }

    const updateQuery = "UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?";
    await pool.query(updateQuery, [username, email, password, id]);
    res.redirect("/user");
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query("DELETE FROM users WHERE id = ?", [id]);
    res.redirect("/user");
  } catch (err) {
    next(err);
  }
});

module.exports = { router };
