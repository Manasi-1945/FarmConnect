import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "../models/User.js";
import Product from "../models/Product.js";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Transport from "../models/Transport.js";
import Issue from "../models/Issue.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Convert MongoDB Extended JSON ($oid, $date) recursively into native JS/Mongoose types
const reviveExtendedJson = (value) => {
  if (Array.isArray(value)) {
    return value.map(reviveExtendedJson);
  }
  if (value && typeof value === "object") {
    if ("$oid" in value && Object.keys(value).length === 1) {
      return new mongoose.Types.ObjectId(value.$oid);
    }
    if ("$date" in value && Object.keys(value).length === 1) {
      return new Date(value.$date);
    }
    const result = {};
    for (const [k, v] of Object.entries(value)) {
      result[k] = reviveExtendedJson(v);
    }
    return result;
  }
  return value;
};

const loadJson = (filename) => {
  const filePath = path.resolve(__dirname, "../../database", filename);
  const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return reviveExtendedJson(raw);
};

const seedDatabase = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing in server/.env");
    }

    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);

    const shouldReset = process.argv.includes("--reset");
    if (shouldReset) {
      console.log("Clearing existing collections...");
      await Promise.all([
        User.deleteMany({}),
        Product.deleteMany({}),
        Cart.deleteMany({}),
        Order.deleteMany({}),
        Transport.deleteMany({}),
        Issue.deleteMany({})
      ]);
    }

    // Hash demo passwords by role
    const passwords = {
      farmer: await bcrypt.hash("farm1234", 10),
      buyer: await bcrypt.hash("buyer1234", 10),
      transporter: await bcrypt.hash("trans1234", 10),
      admin: await bcrypt.hash("admin1234", 10)
    };

    const users = loadJson("users.json").map((u) => ({
      ...u,
      password: passwords[u.role] || passwords.buyer
    }));
    const products = loadJson("products.json");
    const carts = loadJson("carts.json");
    const orders = loadJson("orders.json");
    const transports = loadJson("transports.json");
    const issues = loadJson("issues.json");

    if (shouldReset || (await User.countDocuments()) === 0) {
      await User.insertMany(users);
      console.log(`Seeded ${users.length} users`);
    } else {
      console.log("Users collection already populated (use --reset to overwrite)");
    }

    if (shouldReset || (await Product.countDocuments()) === 0) {
      await Product.insertMany(products);
      console.log(`Seeded ${products.length} products`);
    }

    if (shouldReset || (await Cart.countDocuments()) === 0) {
      await Cart.insertMany(carts);
      console.log(`Seeded ${carts.length} carts`);
    }

    if (shouldReset || (await Order.countDocuments()) === 0) {
      await Order.insertMany(orders);
      console.log(`Seeded ${orders.length} orders`);
    }

    if (shouldReset || (await Transport.countDocuments()) === 0) {
      await Transport.insertMany(transports);
      console.log(`Seeded ${transports.length} transports`);
    }

    if (shouldReset || (await Issue.countDocuments()) === 0) {
      await Issue.insertMany(issues);
      console.log(`Seeded ${issues.length} issues`);
    }

    console.log("FarmConnect seed completed successfully.");
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedDatabase();
