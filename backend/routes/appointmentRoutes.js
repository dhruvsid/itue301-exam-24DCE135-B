const router = require("express").Router();
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const validateAppointment = require("../middleware/validateAppointment");
const reminders = require("../services/reminderEvents");

router.post("/", authGuard, authorize("patient"), validateAppointment, async (req,res,next) => {
  try {
    const { doctorId, date, timeSlot, visitType } = req.body;
    const doctor = await Doctor.findById(doctorId);
    if (!doctor || !doctor.isAvailable) return res.status(400).json({ message: "Doctor unavailable" });
    const day = new Date(date); day.setUTCHours(0,0,0,0);
    const clash = await Appointment.findOne({ doctorId, date: day, timeSlot, status: { $ne: "cancelled" } });
    if (clash) return res.status(409).json({ message: "This slot is already booked" });
    const fee = visitType === "video" ? Math.round(doctor.consultationFee * 0.8) : doctor.consultationFee;
    const appointmentNo = `MED-${Date.now()}-${Math.floor(Math.random()*1000)}`;
    const appointment = await Appointment.create({ appointmentNo, patientId: req.user.id, doctorId, date: day, timeSlot, visitType, fee });
    res.status(201).json({ success: true, appointment });
    reminders.emit("appointmentBooked", { appointmentNo });
  } catch (e) { next(e); }
});
router.get("/my", authGuard, authorize("patient"), async (req,res,next) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id }).populate("doctorId").sort({ date: -1, createdAt: -1 });
    res.json({ success: true, appointments });
  } catch (e) { next(e); }
});
router.patch("/:id/cancel", authGuard, authorize("patient"), async (req,res,next) => {
  try {
    const appointment = await Appointment.findOne({ _id: req.params.id, patientId: req.user.id });
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (appointment.status !== "booked") return res.status(400).json({ message: "Only booked appointments can be cancelled" });
    appointment.status = "cancelled"; await appointment.save();
    res.json({ success: true, appointment });
  } catch (e) { next(e); }
});
router.patch("/:id/status", authGuard, authorize("doctor"), async (req,res,next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    const nextStatus = { booked: "checked-in", "checked-in": "in-consultation", "in-consultation": "completed" };
    if (nextStatus[appointment.status] !== req.body.status) return res.status(400).json({ message: "Invalid status transition" });
    appointment.status = req.body.status; await appointment.save();
    res.json({ success: true, appointment });
  } catch (e) { next(e); }
});
module.exports = router;
