import Product from "../models/Product.js";
import Purchase from "../models/Purchase.js";
import Sale from "../models/Sale.js";

export const getDailySalesReport = async (req, res) => {
    try {

        const date = req.query.date || new Date();

        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);

        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);

        const sales = await Sale.find({
            saleDate: {
                $gte: startDate,
                $lte: endDate
            }
        })
        .populate("customer", "customerName")
        .populate("products.product", "productName");

        res.status(200).json({
            success: true,
            count: sales.length,
            data: sales
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getMonthlySalesReport = async (req, res) => {
    try {

        const report = await Sale.aggregate([
            {
                $group: {
                    _id: {
                        year: { $year: "$saleDate" },
                        month: { $month: "$saleDate" }
                    },
                    totalSales: {
                        $sum: "$totalAmount"
                    },
                    totalInvoices: {
                        $sum: 1
                    }
                }
            },
            {
                $sort: {
                    "_id.year": -1,
                    "_id.month": -1
                }
            }
        ]);

        res.status(200).json({
            success: true,
            data: report
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getPurchaseReport = async (req, res) => {
    try {

        const purchases = await Purchase.find()
            .populate("supplier", "supplierName")
            .populate("products.product", "productName")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: purchases.length,
            data: purchases
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getInventoryReport = async (req, res) => {
    try {

        const products = await Product.find()
            .populate("category", "categoryName")
            .sort({ productName: 1 });

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getLowStockReport = async (req, res) => {
    try {

        const products = await Product.find({
            $expr: {
                $lte: ["$stock", "$minimumStock"]
            }
        });

        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

export const getTopSellingProducts = async (req, res) => {
    try {

        const report = await Sale.aggregate([
            {
                $unwind: "$products"
            },
            {
                $group: {
                    _id: "$products.product",
                    totalSold: {
                        $sum: "$products.quantity"
                    }
                }
            },
            {
                $sort: {
                    totalSold: -1
                }
            },
            {
                $limit: 10
            }
        ]);

        res.status(200).json({
            success: true,
            data: report
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};