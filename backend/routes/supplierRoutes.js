import express from "express";
import {
    addSupplier,
    getAllSuppliers,
    getSupplierById,
    updateSupplier,
    deleteSupplier
} from "../controllers/supplierController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addSupplier);

router.get("/", authMiddleware, getAllSuppliers);

router.get("/:id", authMiddleware, getSupplierById);

router.put("/:id", authMiddleware, updateSupplier);

router.delete("/:id", authMiddleware, deleteSupplier);

export default router;