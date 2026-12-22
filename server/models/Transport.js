import mongoose from "mongoose";

const transportSchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true
    },
    dealId: {
      type: String,
      required: true
    },
    transporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    pickupLocation: {
      type: String,
      default: "Warehouse"
    },
    deliveryLocation: {
      type: String,
      required: true
    },
    vehicleType: {
      type: String,
      default: ""
    },
    vehicleNumber: {
      type: String,
      default: ""
    },
    estimatedDelivery: {
      type: Date,
      default: null
    },
    freightCharge: {
      type: Number,
      default: 0,
      min: 0
    },
    status: {
      type: String,
      enum: ["available", "assigned", "picked_up", "in_transit", "delivered", "cancelled"],
      default: "available"
    },
    notificationRead: {
      type: Boolean,
      default: false
    },
    notes: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Transport = mongoose.model("Transport", transportSchema);

export default Transport;
