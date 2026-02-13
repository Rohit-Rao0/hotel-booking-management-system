const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

const {
  getBlogs,
  getSingleBlog,
  createBlog,
  updateBlog,
  deleteBlog
} = require("../controllers/blogController");


/* ===== PUBLIC ===== */

router.get("/", getBlogs);
router.get("/:id", getSingleBlog);


/* ===== ADMIN ONLY ===== */

router.post("/", auth, role(["superadmin"]), createBlog);
router.put("/:id", auth, role(["superadmin"]), updateBlog);
router.delete("/:id", auth, role(["superadmin"]), deleteBlog);


module.exports = router;
