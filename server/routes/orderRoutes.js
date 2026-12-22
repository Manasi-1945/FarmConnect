import express from "express";
import {
  createOrder,
  getMyOrders,
  getFarmerDeals,
  getOrderById,
  confirmOrder,
  receivePayment,
  validatePromoCode,
  getAllOrders
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/promo/validate", validatePromoCode);

router.use(protect);

router.post("/", authorizeRoles("buyer", "admin"), createOrder);
router.get("/my-orders", getMyOrders);
router.get("/farmer/deals", authorizeRoles("farmer", "admin"), getFarmerDeals);
router.get("/admin/all", authorizeRoles("admin"), getAllOrders);

router.get("/:id", getOrderById);
router.put("/:id/confirm", authorizeRoles("farmer", "admin"), confirmOrder);
router.put("/:id/payment", authorizeRoles("farmer", "admin"), receivePayment);

export default router;
