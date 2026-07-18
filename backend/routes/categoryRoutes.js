import express from "express";
import { createCategory, getCategory } from "../controllers/categoryController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { roleCheck } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, roleCheck(["admin", "super_admin"]), createCategory);
router.get("/", verifyToken, getCategory);

export default router;