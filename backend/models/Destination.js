//Destination.js
import mongoose from "mongoose";

const destinationSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Destination name is required"] 
  },
  package: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Package", 
    required: [true, "Package is required"] 
  },
  description: { 
    type: String, 
    required: [true, "Description is required"] 
  },
  days: { 
    type: Number, 
    required: [true, "Number of days is required"],
    min: [1, "Days must be at least 1"] 
  },
  schedule: { 
    type: String, 
    required: [true, "Schedule is required"] 
  },
  price: { 
    type: Number, 
    required: [true, "Price is required"],
    min: [0, "Price cannot be negative"] 
  },
  image: { 
    type: String 
  }
}, {
  timestamps: true
});

export default mongoose.model("Destination", destinationSchema);