const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoute = require("./routes/auth");

const app = express();
const allowOrigin = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim());

app.use(
  cors({
    origin: allowOrigin,
    credentials: true,
  }),
);

app.use(express.json());

app.use("/api/auth", authRoute);

app.use((req, res) => {
  res.status(404).json({ message: "Route tidak ditemukan" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
