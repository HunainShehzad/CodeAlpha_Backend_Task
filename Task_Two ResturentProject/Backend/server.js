const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const errorHandler = require("./middlware/errorMiddleware.js");



dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Routes
app.use("/api/menu", require("./routes/menuRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/tables", require("./routes/tableRoutes"));
app.use("/api/reservations", require("./routes/reservationRoutes"));
app.use("/api/inventory", require("./routes/inventoryRoutes"));
app.use("/api/auth", require("./routes/authRoute.js"));
app.use("/api/reporting", require("./routes/resportRoute.js"))
app.use(errorHandler);
app.get("/", (req, res) => {
  res.send("Restaurant API Running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));