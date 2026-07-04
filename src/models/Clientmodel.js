const mongoose = require("mongoose");

const clientSchema = new mongoose.Schema({
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  clientName: { type: String, required: true, trim: true },
  phone:      { type: String, default: "" },
  isActive:   { type: Boolean, default: true },
  isPurchase: { type: Boolean, default: false },
  isSale:     { type: Boolean, default: false },
  morning: {
    enabled:  { type: Boolean, default: false },
    quantity: { type: Number,  default: 0 }
  },
  evening: {
    enabled:  { type: Boolean, default: false },
    quantity: { type: Number,  default: 0 }
  },
  rate: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Client", clientSchema);