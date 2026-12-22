import express from "express";
import {
  createIssue,
  getMyIssues,
  updateIssueStatus
} from "../controllers/issueController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createIssue);
router.get("/", getMyIssues);
router.put("/:id", authorizeRoles("admin"), updateIssueStatus);

export default router;
