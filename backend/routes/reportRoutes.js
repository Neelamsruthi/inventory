import express from "express";
import {
    getDailySalesReport,
    getMonthlySalesReport,
    getPurchaseReport,
    getInventoryReport,
    getLowStockReport,
    getTopSellingProducts
} from "../controllers/reportController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
    "/daily-sales",
    authMiddleware,
    getDailySalesReport
);

router.get(
    "/monthly-sales",
    authMiddleware,
    getMonthlySalesReport
);

router.get(
    "/purchases",
    authMiddleware,
    getPurchaseReport
);

router.get(
    "/inventory",
    authMiddleware,
    getInventoryReport
);

router.get(
    "/low-stock",
    authMiddleware,
    getLowStockReport
);

router.get(
    "/top-selling-products",
    authMiddleware,
    getTopSellingProducts
);

export default router;