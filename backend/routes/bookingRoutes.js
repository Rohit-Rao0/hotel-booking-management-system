const router = require("express").Router();
const protect = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const Booking = require("../models/Booking");

// ---------------- USER CREATE BOOKING ----------------
router.post("/", protect, role(["user"]), async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user.id,
      hotel: req.body.hotelId,
      checkIn: req.body.checkIn,
      checkOut: req.body.checkOut,
      guests: req.body.guests,
      status: "booked"
    });

    res.status(201).json({ message: "Booking created", booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- USER BOOKING HISTORY ----------------
router.get("/my", protect, role(["user"]), async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("hotel")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- USER CANCEL BOOKING ----------------
router.put("/cancel/:id", protect, role(["user"]), async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking || booking.user.toString() !== req.user.id)
      return res.status(403).json({ message: "Not allowed" });

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- ADMIN VIEW ALL BOOKINGS ----------------
router.get("/", protect, role(["superadmin"]), async (req, res) => {
  const bookings = await Booking.find().populate("user hotel");
  res.json(bookings);
});

// ---------------- ADMIN UPDATE STATUS ----------------
router.put("/:id", protect, role(["superadmin"]), async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  booking.status = req.body.status;
  await booking.save();
  res.json({ message: "Status updated" });
});

module.exports = router;
