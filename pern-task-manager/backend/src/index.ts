import express from "express";
import dotenv from "dotenv";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.get("/health", (req, res) => {
  res.json({ ok: true });
});
app.listen(PORT, () => {
  console.log("server is on");
});
