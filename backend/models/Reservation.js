//Reservation.js
import mongoose from "mongoose";

const ReservationSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: "Client" },
    date: Date,
    status: { type: String, default: "pending" },
  },
  { timestamps: true }
);

const Reservation = mongoose.model("Reservation", ReservationSchema);

export default Reservation;
