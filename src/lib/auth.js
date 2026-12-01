const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "acme-dev-secret";

function requireUser(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "unauthorized" });
  }
}

function issueToken(user) {
  return jwt.sign({ id: user.id, orgId: user.org_id, role: user.role }, JWT_SECRET);
}

module.exports = { requireUser, issueToken };
