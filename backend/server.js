require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const requestLogger = require("./middleware/requestLogger");
const authRoutes = require("./routes/authRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get("/", (req,res) => res.json({ success: true, message: "MediSlot API is running" }));
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/doctors", doctorRoutes);
app.use("/api/v1/appointments", appointmentRoutes);

app.use((req,res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use((err,req,res,next) => {
  console.error(err);
  const status = err.code === 11000 ? 409 : (err.name === "ValidationError" || err.name === "CastError" ? 400 : 500);
  res.status(status).json({ success: false, message: err.message || "Internal server error" });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`MediSlot API listening on ${PORT}`)))
  .catch(err => { console.error("Database connection failed:", err.message); process.exit(1); });
