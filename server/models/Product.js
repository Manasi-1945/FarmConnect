import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    cropKey: {
      type: String,
      trim: true,
      lowercase: true,
      default: ""
    },
    category: {
      type: String,
      required: true,
      enum: ["Vegetables", "Fruits", "Nuts", "Grains", "Dairy", "Spices", "Other"],
      default: "Vegetables"
    },
    label: {
      type: String,
      trim: true,
      default: ""
    },
    labelType: {
      type: String,
      enum: ["Organic", "Non-GMO", "Conventional"],
      default: "Organic"
    },
    color: {
      type: String,
      trim: true,
      default: "Green"
    },
    description: {
      type: String,
      default: ""
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    quantity: {
      type: Number,
      required: true,
      min: 0
    },
    unit: {
      type: String,
      default: "kg"
    },
    location: {
      type: String,
      default: ""
    },
    image: {
      type: String,
      default: "/images/bhendi.svg"
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5
    },
    reviewCount: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ["available", "sold_out"],
      default: "available"
    }
  },
  {
    timestamps: true
  }
);

productSchema.pre("save", function () {
  if (!this.cropKey && this.name) {
    this.cropKey = this.name.toLowerCase().trim().replace(/\s+/g, "-");
  }
  if (!this.label && this.name) {
    this.label = `${this.labelType === "Organic" ? "Organic" : "Fresh"} ${this.name}`;
  }
});

const Product = mongoose.model("Product", productSchema);

export default Product;
