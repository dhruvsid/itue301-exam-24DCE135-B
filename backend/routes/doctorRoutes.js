const router = require("express").Router();
const Doctor = require("../models/Doctor");
const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");
const NodeCache = require("node-cache");
const cache = new NodeCache({ stdTTL: 60, checkperiod: 10 });

router.get("/", async (req,res,next) => {
  try {
    const cached = cache.get("doctors");
    res.set("X-Cache", cached ? "HIT" : "MISS");
    if (cached) return res.json({ success: true, doctors: cached });
    const doctors = await Doctor.find().sort({ name: 1 });
    cache.set("doctors", doctors);
    res.json({ success: true, doctors });
  } catch (e) { next(e); }
});
router.patch("/:id", authGuard, authorize("doctor"), async (req,res,next) => {
  try {
    const doctor = await Doctor.findByIdAndUpdate(req.params.id, { isAvailable: req.body.isAvailable }, { new: true, runValidators: true });
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    cache.del("doctors");
    res.json({ success: true, doctor, cacheInvalidated: true });
  } catch (e) { next(e); }
});
module.exports = router;
