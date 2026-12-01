const express = require("express");
const db = require("../lib/db");

const router = express.Router();

router.post("/users/:id/role", (req, res) => {
  db.run("UPDATE users SET role = ? WHERE id = ?", [req.body.role, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: "update failed" });
    res.json({ ok: true });
  });
});

module.exports = router;
