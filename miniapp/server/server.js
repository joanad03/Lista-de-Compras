const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const itemsRoutes = require("./routes/items");
const authRoutes = require("./routes/auth");

app.use("/items", itemsRoutes);
app.use("/auth", authRoutes);

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});