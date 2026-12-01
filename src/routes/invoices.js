const express = require("express");
const db = require("../lib/db");

const router = express.Router();

router.get("/:id", (req, res) => {
  db.get("SELECT * FROM invoices WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: "lookup failed" });
    if (!row) return res.status(404).end();
    res.json(row);
  });
});

module.exports = router;
