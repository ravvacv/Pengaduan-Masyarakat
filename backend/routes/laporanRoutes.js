import express from "express";
import {
  createLaporan,
  getLaporan,
  deleteLaporan,
  updateStatus,
  updateLaporan,
  getDetailLaporan,
  deleteStatusMessage,
} from "../controllers/laporanController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";
import { roleCheck } from "../middlewares/roleMiddleware.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.post("/", verifyToken, upload.single("image"), createLaporan);
router.get("/", verifyToken, getLaporan);
router.get("/:id", verifyToken, getDetailLaporan);
router.put("/:id", verifyToken, upload.single("image"), updateLaporan);
router.patch("/:id/status", verifyToken, roleCheck(["admin", "super_admin"]), updateStatus);
router.delete("/:id", verifyToken, deleteLaporan);
router.patch(
  "/:id/delete-message",
  verifyToken,
  roleCheck(["admin", "super_admin"]),
  deleteStatusMessage
);

export default router;