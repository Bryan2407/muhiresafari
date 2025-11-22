import mongoose from "mongoose";

const visitSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
    date: Date,
    notes: String,
    status: { type: String, default: "scheduled" },
  },
  { timestamps: true }
);

const Visit = mongoose.model("Visit", visitSchema);

export default Visit;
