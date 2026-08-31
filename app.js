const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
res.send("Hello from Node.js deployed using Azure DevOps!");
});
app.get("/api", (req, res) => {
res.json({
message: "Azure DevOps CI/CD is working",
status: "success"
});
});
app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});