const sqlite3 = require("sqlite3");

const db = new sqlite3.Database("app.db");
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT, role TEXT, org_id INTEGER)");
  db.run("CREATE TABLE IF NOT EXISTS invoices (id INTEGER PRIMARY KEY, org_id INTEGER, amount_cents INTEGER, customer TEXT)");
});

module.exports = db;
