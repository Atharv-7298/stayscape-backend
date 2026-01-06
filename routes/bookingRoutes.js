import express from "express"
import Booking from "../models/Booking.js"
import { protect } from "../middleware/authMiddleware.js"

const router = express.Router()

// CREATE booking
router.post("/", protect, async (req, res) => {
  try {
    const booking = await Booking.create({
      user: req.user._id,
      property: req.body.property,
      checkIn: req.body.checkIn,
      checkOut: req.body.checkOut,
      guests: req.body.guests,
      totalPrice: req.body.totalPrice,
    });

    const populatedBooking = await booking.populate("property");

    res.status(201).json(populatedBooking);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Booking failed" });
  }
});


// CANCEL booking
router.delete("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // ✅ Ensure user owns the booking
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await booking.deleteOne();

    res.json({ message: "Booking cancelled successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel booking" });
  }
});


// GET logged-in user's bookings
router.get("/my", protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("property"); // ✅ MUST

    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
});


/* ✅ THIS LINE IS MANDATORY */
export default router
