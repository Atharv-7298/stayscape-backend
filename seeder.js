import mongoose from "mongoose"
import dotenv from "dotenv"
import Property from "./models/Property.js"
import properties from "./data/properties.js"

dotenv.config()

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDB Connected ✅")

    await Property.deleteMany()
    console.log("Existing properties removed")

    await Property.insertMany(properties)
    console.log("Properties seeded successfully 🌱")

    process.exit()
  } catch (error) {
    console.error(error)
    process.exit(1)
  }
}

seedDB()
