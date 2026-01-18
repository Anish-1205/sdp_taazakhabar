const express = require("express");
const {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} = require("../controllers/wishlistController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", auth, getWishlist);
router.post("/", auth, addToWishlist);
router.delete("/:stock", auth, removeFromWishlist);

module.exports = router;
