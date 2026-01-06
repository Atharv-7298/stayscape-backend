import express from "express"
import mongoose from "mongoose"
import Property from "../models/Property.js"

const router = express.Router()

// GET all properties
router.get("/", async (req, res) => {
  const properties = await Property.find()
  res.json(properties)
})

// GET property by ID (SAFE)
router.get("/:id", async (req, res) => {
  const { id } = req.params

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid property ID" })
  }

  const property = await Property.findById(id)

  if (!property) {
    return res.status(404).json({ message: "Property not found" })
  }

  res.json(property)
})

export default router
