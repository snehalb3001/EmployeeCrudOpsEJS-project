const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", authRoutes);

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});