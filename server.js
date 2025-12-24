const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.get("/process", (req, res) => {
  res.json({ status: "ok", message: "Server hidup" });
});

app.listen(PORT, () => {
  console.log("Server jalan di http://localhost:" + PORT);
});
