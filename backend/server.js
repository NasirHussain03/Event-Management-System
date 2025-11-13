require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/config/db");

const app = express();
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();

    app.use(cors());
    app.use(express.json());

    // routes
    app.use("/api/auth", require("./src/routes/auth"));
    app.use("/api/products", require("./src/routes/products"));
    app.use("/api/vendor", require("./src/routes/vendor"));
    app.use("/api/admin", require("./src/routes/admin"));
    app.use("/api/orders", require("./src/routes/orders"));

    app.get("/", (req, res) => res.send("Event Management API running"));

    // Global error handler
    app.use((err, req, res, next) => {
      console.error("Error:", err);
      res.status(500).json({ msg: "Internal server error" });
    });

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
})();

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  process.exit(1);
});
