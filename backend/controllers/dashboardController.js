const Hotel = require("../models/Hotel");
const User = require("../models/User");
const Booking = require("../models/Booking");

// SUPER ADMIN STATS
exports.adminStats = async (req, res) => {
  try {

    const totalHotels = await Hotel.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalBookings = await Booking.countDocuments();

    const booked = await Booking.countDocuments({ status: "booked" });
    const cancelled = await Booking.countDocuments({ status: "cancelled" });
    const successful = await Booking.countDocuments({ status: "successful" });

    res.json({
      totalHotels,
      totalUsers,
      totalBookings,
      booked,
      cancelled,
      successful
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};
