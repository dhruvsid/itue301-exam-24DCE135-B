const EventEmitter = require("events");
const reminderEvents = new EventEmitter();
reminderEvents.on("appointmentBooked", ({ appointmentNo, patientEmail }) => {
  setTimeout(() => {
    console.log(`[REMINDER] Appointment ${appointmentNo} reminder prepared for ${patientEmail || "patient"}`);
  }, 2000);
});
module.exports = reminderEvents;
