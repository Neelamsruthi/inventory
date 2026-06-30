import express from "express";
import {
    addSale,
    getAllSales,
    getSaleById,
    deleteSale
} from "../controllers/saleController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addSale);

router.get("/", authMiddleware, getAllSales);

router.get("/:id", authMiddleware, getSaleById);

router.delete("/:id", authMiddleware, deleteSale);

export default router;