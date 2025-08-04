require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const userRoutes = require("./routes/user.js");
const productsRoutes = require("./routes/products.js");
const basketRoutes = require("./routes/basket.js");
const orderRoutes = require("./routes/orders.js");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/products", productsRoutes);
app.use("/api/users", userRoutes);
app.use("/api/basket", basketRoutes);
app.use("/api/orders", orderRoutes);

const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB!"))
  .catch((err) => console.error("Error to connect to MongoDB:", err.message));

app.get("/", (req, res) => {
  res.send("Pet Shop server is running!");
});

app.listen(PORT, () => {
  console.log(`Server listen on PORT ${PORT}`);
});
