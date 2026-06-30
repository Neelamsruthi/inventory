import express from "express";
import {
    addPurchase,
    getAllPurchases,
    getPurchaseById,
    deletePurchase
} from "../controllers/purchaseController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addPurchase);

router.get("/", authMiddleware, getAllPurchases);

router.get("/:id", authMiddleware, getPurchaseById);

router.delete("/:id", authMiddleware, deletePurchase);

export default router;