import express from "express";
import {
  getAvailableJobs,
  getMyDeliveries,
  acceptDeliveryJob,
  updateDeliveryStatus,
  markNotificationRead
} from "../controllers/transportController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(protect);

router.get(
  "/available",
  authorizeRoles("transporter", "farmer", "admin"),
  getAvailableJobs
);
router.get(
  "/my-deliveries",
  authorizeRoles("transporter", "admin"),
  getMyDeliveries
);
router.put(
  "/:id/accept",
  authorizeRoles("transporter", "admin"),
  acceptDeliveryJob
);
router.put(
  "/:id/status",
  authorizeRoles("transporter", "admin"),
  updateDeliveryStatus
);
router.put(
  "/:id/read",
  authorizeRoles("transporter", "admin"),
  markNotificationRead
);

export default router;
