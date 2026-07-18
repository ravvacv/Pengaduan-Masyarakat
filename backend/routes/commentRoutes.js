import express from "express";
import { addComment, deleteComment, getComments, updateComment } from "../controllers/commentController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, addComment);
router.get("/", verifyToken, getComments);
router.delete("/:id", verifyToken, deleteComment);
router.patch("/:id", verifyToken, updateComment);

export default router;