import express from "express";

import {
    createCustomer,
    getCustomers,
    getCustomerById,
    updateCustomer,
    deleteCustomer
} from "../controllers/customerController";

import {
    authenticateToken,
    authorizeRoles
} from "../middleware/authMiddleware";

const router = express.Router();

router.post(
    "/",
    authenticateToken,
    authorizeRoles("Admin", "Sales"),
    createCustomer
);

router.get(
    "/",
    authenticateToken,
    authorizeRoles("Admin", "Sales"),
    getCustomers
);

router.get(
    "/:id",
    authenticateToken,
    authorizeRoles("Admin", "Sales"),
    getCustomerById
);

router.put(
    "/:id",
    authenticateToken,
    authorizeRoles("Admin", "Sales"),
    updateCustomer
);

router.delete(
    "/:id",
    authenticateToken,
    authorizeRoles("Admin", "Sales"),
    deleteCustomer
);

export default router;