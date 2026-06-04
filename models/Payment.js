const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({

  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "booking"
  },

  amount: {
    type: Number,
    required: true
  },

  totalHours: {
    type: Number,
    default: 0
  },

  paymentMethod: {
    type: String,
    default: "UPI"
  },

  paymentDate: {
    type: Date,
    default: Date.now
  }

}, {
  timestamps: true
});

module.exports = mongoose.model(
  "Payment",
  paymentSchema
);