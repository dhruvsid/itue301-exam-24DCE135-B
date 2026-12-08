const mongoose = require("mongoose");
const slots = ["09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30"];
module.exports = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;
  if (!mongoose.isValidObjectId(doctorId)) return res.status(400).json({ message: "Invalid doctorId" });
  if (!date || Number.isNaN(Date.parse(date))) return res.status(400).json({ message: "Valid date is required" });
  const day = new Date(date); day.setUTCHours(0,0,0,0);
  const today = new Date(); today.setUTCHours(0,0,0,0);
  if (day < today) return res.status(400).json({ message: "Past date is not allowed" });
  if (!slots.includes(timeSlot)) return res.status(400).json({ message: "Invalid time slot" });
  if (!["in-person","video"].includes(visitType)) return res.status(400).json({ message: "Invalid visit type" });
  next();
};
