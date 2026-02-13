

const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const {
  createHotel,
  getHotels,
  getHotelById,
  updateHotel,
  deleteHotel
} = require("../controllers/hotelController");



// -------- PUBLIC --------
router.get("/", getHotels);           // everyone can view hotels
router.get("/:id", getHotelById);
   // hotel details public


// -------- ADMIN ONLY --------
router.post("/", auth, role(["superadmin"]), createHotel);
router.put("/:id", auth, role(["superadmin"]), updateHotel);
router.delete("/:id", auth, role(["superadmin"]), deleteHotel);


module.exports = router;
