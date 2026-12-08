require("dotenv").config();
const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");
(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Doctor.deleteMany({});
    await Doctor.insertMany([
      { name: "Dr. Rahul Sharma", specialization: "Cardiology", consultationFee: 500, isAvailable: true },
      { name: "Dr. Priya Patel", specialization: "Dermatology", consultationFee: 700, isAvailable: true },
      { name: "Dr. Amit Shah", specialization: "Neurology", consultationFee: 1000, isAvailable: false },
      { name: "Dr. Neha Desai", specialization: "Pediatrics", consultationFee: 600, isAvailable: true }
    ]);
    console.log("Seeded 4 doctors (one unavailable).");
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
