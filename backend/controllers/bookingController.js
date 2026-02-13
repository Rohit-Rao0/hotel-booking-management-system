const Booking = require("../models/Booking");

/* ================= USER CREATE BOOKING ================= */
const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user.id,
      hotel: req.body.hotelId,
      checkIn: req.body.checkIn,
      checkOut: req.body.checkOut,
      guests: req.body.guests
    });

    res.json({ message: "Room booked successfully", booking });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= USER BOOKINGS ================= */
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate("hotel");

    res.json(bookings);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= USER CANCEL ================= */
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= ADMIN UPDATE STATUS ================= */
const updateStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking)
      return res.status(404).json({ message: "Booking not found" });

    booking.status = req.body.status;
    await booking.save();

    res.json({ message: "Status updated" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ⭐ VERY IMPORTANT EXPORT ⭐ */
module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking,
  updateStatus
};
