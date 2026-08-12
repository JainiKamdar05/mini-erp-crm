import express from "express";
import {
    registerUser,
    loginUser
} from "../controllers/authControllers";

import {
    authenticateToken,
    authorizeRoles
} from "../middleware/authMiddleware";

const router = express.Router();

router.post("/register", registerUser);

router.post("/login", loginUser);

router.get(
    "/profile",
    authenticateToken,
    (req, res) => {
        res.json({
            message: "You accessed a protected route",
            user: (req as any).user
        });
    }
);

router.get(
    "/admin-test",
    authenticateToken,
    authorizeRoles("Admin"),
    (req, res) => {
        res.json({
            message: "You have Admin access"
        });
    }
);

export default router;