import { Request, Response } from "express";
import pool from "../config/db";

export const createCustomer = async (req: Request, res: Response) => {
    try {
        const {
            customer_name,
            mobile,
            email,
            business_name,
            gst_number,
            customer_type,
            address,
            status,
            follow_up_date,
            notes
        } = req.body;

        // Required fields
        if (!customer_name || !mobile || !customer_type) {
            return res.status(400).json({
                message: "Customer name, mobile and customer type are required"
            });
        }

        // Validate customer type
        const validTypes = [
            "Retail",
            "Wholesale",
            "Distributor"
        ];

        if (!validTypes.includes(customer_type)) {
            return res.status(400).json({
                message: "Invalid customer type"
            });
        }

        // Validate status if provided
        const validStatuses = [
            "Lead",
            "Active",
            "Inactive"
        ];

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid customer status"
            });
        }

        const [result] = await pool.execute(
            `INSERT INTO customers
            (
                customer_name,
                mobile,
                email,
                business_name,
                gst_number,
                customer_type,
                address,
                status,
                follow_up_date,
                notes
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                customer_name,
                mobile,
                email || null,
                business_name || null,
                gst_number || null,
                customer_type,
                address || null,
                status || "Lead",
                follow_up_date || null,
                notes || null
            ]
        );

        res.status(201).json({
            message: "Customer created successfully",
            customerId: (result as any).insertId
        });

    } catch (error) {
        console.error("Create customer error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};



export const getCustomers = async (req: Request, res: Response) => {
    try {
        const page = Math.max(
            parseInt(req.query.page as string) || 1,
            1
        );

        const limit = Math.min(
            parseInt(req.query.limit as string) || 10,
            100
        );

        const search = (req.query.search as string) || "";

        const offset = (page - 1) * limit;

        const searchPattern = `%${search}%`;

        // LIMIT and OFFSET are inserted as validated numbers
        const [customers] = await pool.execute(
            `SELECT *
             FROM customers
             WHERE customer_name LIKE ?
                OR mobile LIKE ?
                OR email LIKE ?
                OR business_name LIKE ?
             ORDER BY created_at DESC
             LIMIT ${limit} OFFSET ${offset}`,
            [
                searchPattern,
                searchPattern,
                searchPattern,
                searchPattern
            ]
        );

        // Count matching customers
        const [countResult] = await pool.execute(
            `SELECT COUNT(*) AS total
             FROM customers
             WHERE customer_name LIKE ?
                OR mobile LIKE ?
                OR email LIKE ?
                OR business_name LIKE ?`,
            [
                searchPattern,
                searchPattern,
                searchPattern,
                searchPattern
            ]
        );

        const total = Number((countResult as any[])[0].total);

        res.status(200).json({
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            customers
        });

    } catch (error) {
        console.error("Get customers error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const getCustomerById = async (req: Request, res: Response) => {
    try {
        const customerId = parseInt(req.params.id);

        if (isNaN(customerId) || customerId <= 0) {
            return res.status(400).json({
                message: "Invalid customer ID"
            });
        }

        const [rows] = await pool.execute(
            `SELECT *
             FROM customers
             WHERE id = ?`,
            [customerId]
        );

        const customers = rows as any[];

        if (customers.length === 0) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        res.status(200).json({
            customer: customers[0]
        });

    } catch (error) {
        console.error("Get customer by ID error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

export const updateCustomer = async (req: Request, res: Response) => {
    try {
        const customerId = parseInt(req.params.id);

        // Validate ID
        if (isNaN(customerId) || customerId <= 0) {
            return res.status(400).json({
                message: "Invalid customer ID"
            });
        }

        const {
            customer_name,
            mobile,
            email,
            business_name,
            gst_number,
            customer_type,
            address,
            status,
            follow_up_date,
            notes
        } = req.body;

        // Required fields
        if (!customer_name || !mobile || !customer_type) {
            return res.status(400).json({
                message: "Customer name, mobile and customer type are required"
            });
        }

        // Validate customer type
        const validTypes = [
            "Retail",
            "Wholesale",
            "Distributor"
        ];

        if (!validTypes.includes(customer_type)) {
            return res.status(400).json({
                message: "Invalid customer type"
            });
        }

        // Validate status
        const validStatuses = [
            "Lead",
            "Active",
            "Inactive"
        ];

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid customer status"
            });
        }

        // Check if customer exists
        const [existingCustomer] = await pool.execute(
            `SELECT id
             FROM customers
             WHERE id = ?`,
            [customerId]
        );

        if ((existingCustomer as any[]).length === 0) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        // Update customer
        await pool.execute(
            `UPDATE customers
             SET
                customer_name = ?,
                mobile = ?,
                email = ?,
                business_name = ?,
                gst_number = ?,
                customer_type = ?,
                address = ?,
                status = ?,
                follow_up_date = ?,
                notes = ?
             WHERE id = ?`,
            [
                customer_name,
                mobile,
                email || null,
                business_name || null,
                gst_number || null,
                customer_type,
                address || null,
                status || "Lead",
                follow_up_date || null,
                notes || null,
                customerId
            ]
        );

        res.status(200).json({
            message: "Customer updated successfully",
            customerId
        });

    } catch (error) {
        console.error("Update customer error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

export const deleteCustomer = async (req: Request, res: Response) => {
    try {
        const customerId = parseInt(req.params.id);

        // Validate ID
        if (isNaN(customerId) || customerId <= 0) {
            return res.status(400).json({
                message: "Invalid customer ID"
            });
        }

        // Check if customer exists
        const [existingCustomer] = await pool.execute(
            `SELECT id
             FROM customers
             WHERE id = ?`,
            [customerId]
        );

        if ((existingCustomer as any[]).length === 0) {
            return res.status(404).json({
                message: "Customer not found"
            });
        }

        // Delete customer
        await pool.execute(
            `DELETE FROM customers
             WHERE id = ?`,
            [customerId]
        );

        res.status(200).json({
            message: "Customer deleted successfully",
            customerId
        });

    } catch (error) {
        console.error("Delete customer error:", error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
};