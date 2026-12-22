import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["farmer", "buyer", "transporter", "admin"],
      default: "buyer"
    },
    address: {
      type: String,
      default: ""
    },
    city: {
      type: String,
      default: ""
    },
    state: {
      type: String,
      default: ""
    },
    pincode: {
      type: String,
      default: ""
    },
    region: {
      type: String,
      default: ""
    },
    farmName: {
      type: String,
      default: ""
    },
    bio: {
      type: String,
      default: ""
    },
    vehicleType: {
      type: String,
      default: ""
    },
    vehicleNumber: {
      type: String,
      default: ""
    },
    profileImage: {
      type: String,
      default: ""
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5
    },
    isVerified: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

export default User;
