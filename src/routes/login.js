const express = require("express");

const router = express.Router();

router.get("/callback", (req, res) => {
  res.redirect(req.query.next || "/");
});

module.exports = router;
