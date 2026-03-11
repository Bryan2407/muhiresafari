import mongoose from "mongoose"; // Required import

const acomodationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    package: { type: mongoose.Schema.Types.ObjectId, ref: "AcomodPackage" },
    description: { type: String },
    days: { type: Number },
    schedule: { type: String },
    price: { type: Number },
    images: [String], // Allows multiple images
    location: { type: String },
  },
  { timestamps: true }
);

const Acomodation = mongoose.model("Acomodation", acomodationSchema);
export default Acomodation; // Correct export
