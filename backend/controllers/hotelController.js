const Hotel = require("../models/Hotel");


/* ===============================
   GET ALL HOTELS (PUBLIC)
================================ */
exports.getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find().sort({ createdAt: -1 });
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ===============================
   GET SINGLE HOTEL (PUBLIC)
================================ */
exports.getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel)
      return res.status(404).json({ message: "Hotel not found" });

    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ===============================
   CREATE HOTEL (SUPER ADMIN)
================================ */
exports.createHotel = async (req, res) => {
  try {
    const { name, location, price, description, image } = req.body;

    if (!name || !location || !price || !description || !image) {
      return res.status(400).json({ message: "All fields including image required" });
    }

    const hotel = await Hotel.create({
      name,
      location,
      price,
      description,
      image
    });

    res.status(201).json({
      message: "Hotel created successfully",
      hotel
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ===============================
   UPDATE HOTEL (SUPER ADMIN)
================================ */
exports.updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel)
      return res.status(404).json({ message: "Hotel not found" });

    const { name, location, price, description, image } = req.body;

    hotel.name = name || hotel.name;
    hotel.location = location || hotel.location;
    hotel.price = price || hotel.price;
    hotel.description = description || hotel.description;
    hotel.image = image || hotel.image;

    await hotel.save();

    res.json({
      message: "Hotel updated successfully",
      hotel
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ===============================
   DELETE HOTEL (SUPER ADMIN)
================================ */
exports.deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel)
      return res.status(404).json({ message: "Hotel not found" });

    await hotel.deleteOne();

    res.json({ message: "Hotel deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

