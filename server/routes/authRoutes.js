import express from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  getFarmers,
  getFarmerById,
  getAllUsers,
  forgotPassword
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public auth routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);

// Public farmer directory
router.get("/farmers", getFarmers);
router.get("/farmers/:id", getFarmerById);

// Protected profile routes
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Admin user listing
router.get("/users", protect, authorizeRoles("admin"), getAllUsers);

export default router;
