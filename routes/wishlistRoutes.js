import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// TOGGLE wishlist
router.post("/:propertyId", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const propertyId = req.params.propertyId;

    const exists = user.wishlist.includes(propertyId);

    if (exists) {
      user.wishlist = user.wishlist.filter(
        (id) => id.toString() !== propertyId
      );
    } else {
      user.wishlist.push(propertyId);
    }

    await user.save();

    await user.populate("wishlist");

    res.json(user.wishlist);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Wishlist update failed" });
  }
});

// GET wishlist
router.get("/", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("wishlist");
    res.json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch wishlist" });
  }
});

export default router;
