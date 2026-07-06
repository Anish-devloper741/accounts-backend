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
    quantity: { type: Number,  default: 0 },
  },
  evening: {
    enabled:  { type: Boolean, default: false },
    quantity: { type: Number,  default: 0 },
  },
  rate: { type: Number, default: 0 },

  // ✅ BUG FIX: 'advance' was missing from the schema.
  //    ClientPaymentScreen calls PUT /clients/:id with { advance: X }.
  //    Without this field, mongoose silently drops it (strict mode = true by default),
  //    so the value was never saved and paid column always showed 0.
  advance: { type: Number, default: 0 },

}, { timestamps: true });

module.exports = mongoose.model("Client", clientSchema);