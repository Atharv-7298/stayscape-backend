import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },

    // ✅ NEW FIELD
    category: {
      type: String,
      required: true,
      enum: [
        "Beachfront",
        "Cabins",
        "Luxe",
        "Trending",
        "Treehouses",
        "Lakefront",
        "Countryside",
        "Amazing pools",
      ],
    },

    rating: Number,
    reviews: Number,
    image: String,
    description: String,
    about: String,

    guests: Number,
    bedrooms: Number,
    beds: Number,
    baths: Number,

    amenities: [String],
  },
  { timestamps: true }
);

const Property = mongoose.model("Property", propertySchema);
export default Property;
