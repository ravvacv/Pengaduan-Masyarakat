import express from "express";
import {
    getUsers,
    deleteUser,
    updateUser,
    createUser
} from "../controllers/userController.js";

import { verifyToken } from "../middlewares/authMiddleware.js";
import { roleCheck } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, roleCheck(["super_admin"]), getUsers);
router.post("/", verifyToken, roleCheck(["super_admin"]), createUser);
router.patch("/:id", verifyToken, roleCheck(["super_admin"]), updateUser);
router.delete("/:id", verifyToken, roleCheck(["super_admin"]), deleteUser);

export default router;