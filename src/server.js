const express = require("express");
const { requireUser } = require("./lib/auth");

const app = express();
app.use(express.json());

app.use("/login", require("./routes/login"));
app.use("/api/users", requireUser, require("./routes/users"));
app.use("/api/invoices", requireUser, require("./routes/invoices"));
app.use("/api/files", requireUser, require("./routes/files"));
app.use("/api/tools", requireUser, require("./routes/tools"));
app.use("/api/webhooks", requireUser, require("./routes/webhooks"));
app.use("/api/admin", require("./routes/admin"));

app.listen(3000);
